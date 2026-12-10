const { handleLogout } = require("../../lib/db-auth");

module.exports = (req, res) => handleLogout(req, res);
