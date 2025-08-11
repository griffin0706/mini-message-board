const db = require("../db");

const getMessages = (req, res) => {
  res.render("index", { messages: db.messages });
};

module.exports = { getMessages };
