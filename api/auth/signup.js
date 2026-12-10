const { handleSignup } = require("../../lib/db-auth");

module.exports = (req, res) => handleSignup(req, res);
