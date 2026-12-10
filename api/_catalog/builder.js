// Shared helpers to assemble runnable standalone HTML and multi-file ZIP exports

export function buildStandaloneHtml(item, assetDataUrls = {}) {
  let html = item.html;
  let css = item.css;
  let js = item.js;

  for (const [assetPath, dataUrl] of Object.entries(assetDataUrls)) {
    html = html.split(assetPath).join(dataUrl);
    css = css.split(assetPath).join(dataUrl);
    js = js.split(assetPath).join(dataUrl);
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${escapeHtml(item.title)} — CrestUI Open Build</title>
  <style>
html { -webkit-text-size-adjust: 100%; width: 100%; max-width: 100%; overflow-x: hidden; overflow-x: clip; }
body { width: 100%; max-width: 100%; overflow-x: hidden; overflow-x: clip; }
${css}
  </style>
</head>
<body>
${html}
  <script>
${js}
  </script>
</body>
</html>`;
}

export function buildProjectFiles(item, binaryAssets = {}) {
  let html = item.html;
  let css = item.css;
  let js = item.js;
  const assetEntries = [];

  const relMap = {};
  for (const [assetPath, bytes] of Object.entries(binaryAssets)) {
    const filename = assetPath.split("/").pop();
    const relPath = `./assets/${filename}`;
    relMap[assetPath] = relPath;
    html = html.split(assetPath).join(relPath);
    css = css.split(assetPath).join(relPath);
    js = js.split(assetPath).join(relPath);
    assetEntries.push({ name: `${item.id}/assets/${filename}`, content: bytes });
  }

  const readme = `# ${item.title}

Category: ${item.category} (${item.section})
Stack: ${item.stack.join(", ")}

## Description
${item.description}

## Quick Start
Open \`standalone.html\` directly in any browser, or serve the folder locally to run \`index.html\`:

\`\`\`bash
npx serve .
\`\`\`

For React projects, copy \`${pascalName(item.id)}.jsx\` into your components folder.
`;

  const linkedHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${escapeHtml(item.title)}</title>
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
${html}
  <script src="./script.js"></script>
</body>
</html>`;

  const baseGuardCss = `html { -webkit-text-size-adjust: 100%; width: 100%; max-width: 100%; overflow-x: hidden; overflow-x: clip; }\nbody { width: 100%; max-width: 100%; overflow-x: hidden; overflow-x: clip; }\n`;

  return [
    { name: `${item.id}/index.html`, content: linkedHtml },
    { name: `${item.id}/standalone.html`, content: buildStandaloneHtml(item, relMap) },
    { name: `${item.id}/styles.css`, content: `${baseGuardCss}${css}` },
    { name: `${item.id}/script.js`, content: js },
    { name: `${item.id}/${pascalName(item.id)}.jsx`, content: item.react },
    { name: `${item.id}/PROMPT.md`, content: item.prompt },
    { name: `${item.id}/README.md`, content: readme },
    ...assetEntries,
  ];
}

export function pascalName(slug) {
  return slug
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
