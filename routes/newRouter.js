const { Router } = require("express");
const newRouter = Router();
const { getNew, postNew } = require("../controller/newController");

newRouter.get("/", getNew);

newRouter.post("/", postNew);

module.exports = newRouter;
