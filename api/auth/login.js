const { handleLogin } = require("../../lib/db-auth");

module.exports = (req, res) => handleLogin(req, res);
