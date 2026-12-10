const { handleGoogle } = require("../../lib/db-auth");

module.exports = (req, res) => handleGoogle(req, res);
