const db = require("../db");

const getNew = (req, res) => {
  res.render("new");
};

const postNew = (req, res) => {
  db.messages.push({
    text: req.body.messageText,
    user: req.body.messageUser,
    added: new Date(),
  });

  res.redirect("/");
};

module.exports = { getNew, postNew };
