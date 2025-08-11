const { Router } = require("express");
const indexRouter = Router();
const { getMessages } = require("../controller/indexController");

indexRouter.get("/", getMessages);

module.exports = indexRouter;
