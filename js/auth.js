const authMode = document.body.dataset.authPage === "signup" ? "signup" : "login";
const isSignup = authMode === "signup";
const defaultTitle = isSignup ? "Create your CrestUI account" : "Log in to CrestUI";

const authEls = {
  title: document.getElementById("auth-title"),
  mainView: document.getElementById("auth-main-view"),
  form: document.getElementById("auth-form"),
  usernameInput: document.getElementById("auth-username"),
  emailInput: document.getElementById("auth-email"),
  passwordInput: document.getElementById("auth-password"),
  confirmInput: document.getElementById("auth-confirm-password"),
  error: document.getElementById("auth-error"),
  submitBtn: document.getElementById("auth-submit-btn"),
  googleBtn: document.getElementById("google-auth-btn"),
  googleLabel: document.getElementById("google-auth-label"),
  googleSetupView: document.getElementById("google-setup-view"),
  googleSetupForm: document.getElementById("google-setup-form"),
  googleSetupEmail: document.getElementById("google-setup-email"),
  googleUsernameInput: document.getElementById("google-username"),
  googlePasswordFields: document.getElementById("google-password-fields"),
  googlePasswordInput: document.getElementById("google-password"),
  googleConfirmInput: document.getElementById("google-confirm-password"),
  googleSetupError: document.getElementById("google-setup-error"),
  googleSetupBackBtn: document.getElementById("google-setup-back-btn"),
  googleSetupSubmitBtn: document.getElementById("google-setup-submit-btn"),
  passwordToggleBtns: Array.from(document.querySelectorAll(".password-toggle-btn")),
};

let googleClientId = null;
let googleTokenClient = null;
let googlePopupPending = false;
let pendingGoogleAuth = null;

function saveAuthHint(user) {
  try {
    if (user && user.email) {
      localStorage.setItem(
        "crestui_auth_hint",
        JSON.stringify({
          username: user.username || "",
          name: user.name || user.username || user.email.split("@")[0],
          email: user.email,
        })
      );
      document.documentElement.dataset.auth = "in";
    } else {
      localStorage.removeItem("crestui_auth_hint");
      delete document.documentElement.dataset.auth;
    }
  } catch {}
}

function redirectHome(user) {
  if (user) saveAuthHint(user);
  window.location.replace("/");
}

function setAuthError(msg = "") {
  if (authEls.error) {
    authEls.error.textContent = msg;
    authEls.error.classList.toggle("hidden", !msg);
  }
  if (authEls.confirmInput) {
    authEls.confirmInput.classList.toggle("is-invalid", Boolean(msg) && isSignup);
  }
}

function setGoogleSetupError(msg = "") {
  if (authEls.googleSetupError) {
    authEls.googleSetupError.textContent = msg;
    authEls.googleSetupError.classList.toggle("hidden", !msg);
  }
  if (authEls.googleConfirmInput) {
    authEls.googleConfirmInput.classList.toggle(
      "is-invalid",
      Boolean(msg) && authEls.googleConfirmInput.value.length > 0
    );
  }
}

function resetPasswordVisibility() {
  authEls.passwordToggleBtns.forEach((btn) => {
    const input = document.getElementById(btn.dataset.toggleTarget);
    if (input) input.type = "password";
    btn.setAttribute("aria-pressed", "false");
    const isConfirm = btn.dataset.toggleTarget && btn.dataset.toggleTarget.includes("confirm");
    btn.setAttribute("aria-label", isConfirm ? "Show confirm password" : "Show password");
  });
}

function setAuthLoading(isLoading, source = "form", customLabel = null) {
  if (authEls.submitBtn) {
    authEls.submitBtn.disabled = isLoading;
    if (isLoading && (source === "form" || customLabel)) {
      authEls.submitBtn.textContent = customLabel || (isSignup ? "Creating account..." : "Logging in...");
    } else {
      authEls.submitBtn.textContent = isSignup ? "Sign up" : "Log in";
    }
  }
  if (authEls.googleBtn) {
    authEls.googleBtn.disabled = isLoading;
  }
  if (authEls.googleLabel) {
    authEls.googleLabel.textContent =
      isLoading && source === "google" ? customLabel || "Continue with Google" : "Continue with Google";
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 25000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function showGoogleSetupView(email, hasPassword) {
  setAuthError("");
  setGoogleSetupError("");
  resetPasswordVisibility();
  if (authEls.mainView) authEls.mainView.classList.add("hidden");
  if (authEls.googleSetupView) authEls.googleSetupView.classList.remove("hidden");
  if (authEls.title) authEls.title.textContent = "Choose your username";
  if (authEls.googleSetupEmail) authEls.googleSetupEmail.textContent = email || "";
  if (authEls.googlePasswordFields) authEls.googlePasswordFields.classList.toggle("hidden", Boolean(hasPassword));
  if (authEls.googleUsernameInput) {
    authEls.googleUsernameInput.value = "";
    setTimeout(() => authEls.googleUsernameInput.focus(), 60);
  }
  if (authEls.googlePasswordInput) authEls.googlePasswordInput.value = "";
  if (authEls.googleConfirmInput) authEls.googleConfirmInput.value = "";
}

function hideGoogleSetupView() {
  pendingGoogleAuth = null;
  setGoogleSetupError("");
  resetPasswordVisibility();
  if (authEls.googleSetupView) authEls.googleSetupView.classList.add("hidden");
  if (authEls.mainView) authEls.mainView.classList.remove("hidden");
  if (authEls.title) authEls.title.textContent = defaultTitle;
}

async function handleGoogleTokenResponse(response) {
  googlePopupPending = false;
  if (!response || response.error) {
    setAuthLoading(false);
    if (response && response.error && response.error !== "popup_closed" && response.error !== "access_denied") {
      setAuthError("Google sign-in failed. Please try again.");
    }
    return;
  }
  if (!response.access_token) {
    setAuthLoading(false);
    setAuthError("Google sign-in did not return a token.");
    return;
  }
  setAuthError("");
  setAuthLoading(true, "google", "Logging in...");
  try {
    const res = await fetchWithTimeout(
      "/api/auth/google",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ accessToken: response.access_token }),
      },
      25000
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setAuthError(data.error || "Google sign-in failed. Please try again.");
      return;
    }
    if (data.needsUsername) {
      pendingGoogleAuth = {
        accessToken: response.access_token,
        email: data.email || "",
        hasPassword: Boolean(data.hasPassword),
      };
      showGoogleSetupView(pendingGoogleAuth.email, pendingGoogleAuth.hasPassword);
      return;
    }
    redirectHome(data.user || null);
  } catch (err) {
    setAuthError(
      err && err.name === "AbortError"
        ? "Login timed out while connecting to the database. Please try again."
        : "Unable to reach server for Google sign-in."
    );
  } finally {
    setAuthLoading(false);
  }
}

function initGoogleSignIn() {
  if (!googleClientId) return false;
  if (!window.google || !window.google.accounts || !window.google.accounts.oauth2) return false;
  if (!googleTokenClient) {
    googleTokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: googleClientId,
      scope: "openid email profile",
      callback: handleGoogleTokenResponse,
      error_callback: (err) => {
        googlePopupPending = false;
        setAuthLoading(false);
        if (err && err.type !== "popup_closed") {
          setAuthError("Google sign-in popup could not open. Please allow popups and try again.");
        }
      },
    });
  }
  return true;
}

window.addEventListener("focus", () => {
  if (!googlePopupPending) return;
  setTimeout(() => {
    if (googlePopupPending) {
      googlePopupPending = false;
      setAuthLoading(false);
    }
  }, 1200);
});

async function loadAuthSessionAndConfig() {
  try {
    const res = await fetch("/api/auth/me", { credentials: "same-origin" });
    if (!res.ok) return;
    const data = await res.json();
    if (data.googleClientId) {
      googleClientId = data.googleClientId;
      initGoogleSignIn();
    }
    if (data.user && data.user.email) {
      redirectHome(data.user);
      return;
    }
  } catch {}
  document.documentElement.style.visibility = "";
}

authEls.passwordToggleBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.toggleTarget);
    if (!input) return;
    const isShown = input.type === "text";
    input.type = isShown ? "password" : "text";
    btn.setAttribute("aria-pressed", String(!isShown));
    const isConfirm = btn.dataset.toggleTarget && btn.dataset.toggleTarget.includes("confirm");
    btn.setAttribute(
      "aria-label",
      !isShown ? (isConfirm ? "Hide confirm password" : "Hide password") : isConfirm ? "Show confirm password" : "Show password"
    );
  });
});

if (authEls.usernameInput) authEls.usernameInput.addEventListener("input", () => setAuthError(""));
if (authEls.emailInput) authEls.emailInput.addEventListener("input", () => setAuthError(""));
if (authEls.passwordInput) authEls.passwordInput.addEventListener("input", () => setAuthError(""));
if (authEls.confirmInput) authEls.confirmInput.addEventListener("input", () => setAuthError(""));
if (authEls.googleUsernameInput) authEls.googleUsernameInput.addEventListener("input", () => setGoogleSetupError(""));
if (authEls.googlePasswordInput) authEls.googlePasswordInput.addEventListener("input", () => setGoogleSetupError(""));
if (authEls.googleConfirmInput) authEls.googleConfirmInput.addEventListener("input", () => setGoogleSetupError(""));

if (authEls.googleBtn) {
  authEls.googleBtn.addEventListener("click", async () => {
    setAuthError("");
    if (!googleClientId) {
      try {
        const res = await fetch("/api/auth/config", { credentials: "same-origin" });
        const data = await res.json().catch(() => ({}));
        if (data.googleClientId) googleClientId = data.googleClientId;
      } catch {}
    }
    if (!googleClientId) {
      setAuthError("Google Sign-In is not configured. Add GOOGLE_CLIENT_ID to your environment variables.");
      return;
    }
    if (initGoogleSignIn() && googleTokenClient) {
      googlePopupPending = true;
      setAuthLoading(true, "google", null);
      googleTokenClient.requestAccessToken({ prompt: "select_account" });
    } else {
      setAuthError("Google Sign-In script is still loading or blocked. Please refresh and try again.");
    }
  });
}

if (authEls.googleSetupBackBtn) {
  authEls.googleSetupBackBtn.addEventListener("click", () => hideGoogleSetupView());
}

if (authEls.googleSetupForm) {
  authEls.googleSetupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!pendingGoogleAuth || !pendingGoogleAuth.accessToken) {
      hideGoogleSetupView();
      setAuthError("Google session expired. Please click Continue with Google again.");
      return;
    }
    const username = authEls.googleUsernameInput ? authEls.googleUsernameInput.value.trim() : "";
    const password = authEls.googlePasswordInput ? authEls.googlePasswordInput.value : "";
    const confirmPassword = authEls.googleConfirmInput ? authEls.googleConfirmInput.value : "";

    if (!/^[a-zA-Z0-9._-]{3,30}$/.test(username)) {
      setGoogleSetupError("Username must be 3 to 30 characters using only letters, numbers, '.', '_', or '-'.");
      if (authEls.googleUsernameInput) authEls.googleUsernameInput.focus();
      return;
    }
    if (password) {
      if (password.length < 8) {
        setGoogleSetupError("Password must be at least 8 characters.");
        if (authEls.googlePasswordInput) authEls.googlePasswordInput.focus();
        return;
      }
      if (password.length > 128) {
        setGoogleSetupError("Password must be 128 characters or fewer.");
        if (authEls.googlePasswordInput) authEls.googlePasswordInput.focus();
        return;
      }
      if (!/\S/.test(password)) {
        setGoogleSetupError("Password cannot be only spaces.");
        if (authEls.googlePasswordInput) authEls.googlePasswordInput.focus();
        return;
      }
      if (password !== confirmPassword) {
        setGoogleSetupError("Passwords do not match. Please enter the same password in both fields.");
        if (authEls.googleConfirmInput) authEls.googleConfirmInput.focus();
        return;
      }
    }

    setGoogleSetupError("");
    if (authEls.googleSetupSubmitBtn) {
      authEls.googleSetupSubmitBtn.disabled = true;
      authEls.googleSetupSubmitBtn.textContent = "Saving...";
    }
    if (authEls.googleSetupBackBtn) authEls.googleSetupBackBtn.disabled = true;

    try {
      const res = await fetchWithTimeout(
        "/api/auth/google",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            accessToken: pendingGoogleAuth.accessToken,
            username,
            password,
            confirmPassword,
          }),
        },
        25000
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setGoogleSetupError(data.error || "Unable to save username. Please try again.");
        return;
      }
      redirectHome(data.user || null);
    } catch (err) {
      setGoogleSetupError(
        err && err.name === "AbortError"
          ? "Request timed out while saving username. Please try again."
          : "Unable to reach server. Please try again."
      );
    } finally {
      if (authEls.googleSetupSubmitBtn) {
        authEls.googleSetupSubmitBtn.disabled = false;
        authEls.googleSetupSubmitBtn.textContent = "Continue";
      }
      if (authEls.googleSetupBackBtn) authEls.googleSetupBackBtn.disabled = false;
    }
  });
}

if (authEls.form) {
  authEls.form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const identifier = authEls.emailInput ? authEls.emailInput.value.trim() : "";
    const username = authEls.usernameInput ? authEls.usernameInput.value.trim() : "";
    const password = authEls.passwordInput ? authEls.passwordInput.value : "";
    const confirmPassword = authEls.confirmInput ? authEls.confirmInput.value : "";

    if (isSignup && !/^[a-zA-Z0-9._-]{3,30}$/.test(username)) {
      setAuthError("Username must be 3 to 30 characters using only letters, numbers, '.', '_', or '-'.");
      if (authEls.usernameInput) authEls.usernameInput.focus();
      return;
    }
    if (password.length < 8) {
      setAuthError("Password must be at least 8 characters.");
      if (authEls.passwordInput) authEls.passwordInput.focus();
      return;
    }
    if (password.length > 128) {
      setAuthError("Password must be 128 characters or fewer.");
      if (authEls.passwordInput) authEls.passwordInput.focus();
      return;
    }
    if (isSignup && !/\S/.test(password)) {
      setAuthError("Password cannot be only spaces.");
      if (authEls.passwordInput) authEls.passwordInput.focus();
      return;
    }
    if (isSignup && password !== confirmPassword) {
      setAuthError("Passwords do not match. Please enter the same password in both fields.");
      if (authEls.confirmInput) authEls.confirmInput.focus();
      return;
    }

    const endpoint = isSignup ? "/api/auth/signup" : "/api/auth/login";
    const payload = isSignup
      ? { username, email: identifier, password, confirmPassword }
      : { identifier, password };

    setAuthLoading(true, "form");
    try {
      const res = await fetchWithTimeout(
        endpoint,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify(payload),
        },
        25000
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed. Please try again.");
        return;
      }
      redirectHome(data.user || null);
    } catch (err) {
      setAuthError(
        err && err.name === "AbortError"
          ? "Request timed out connecting to the database. Please try again."
          : "Unable to reach server. Make sure Node server is running."
      );
    } finally {
      setAuthLoading(false);
    }
  });
}

window.addEventListener("load", () => initGoogleSignIn());
const gsiScript = document.querySelector('script[src*="accounts.google.com/gsi/client"]');
if (gsiScript) {
  gsiScript.addEventListener("load", () => initGoogleSignIn());
}

loadAuthSessionAndConfig();
const firstFocus = isSignup ? authEls.usernameInput : authEls.emailInput;
if (firstFocus) firstFocus.focus();
