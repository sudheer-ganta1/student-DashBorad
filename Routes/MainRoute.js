const express = require("express");
const route = express.Router();
const controller = require("../Controllers/CustomerControllers");

route.post("/endpoint", controller.NewRawData);
route.get("/singleid", controller.rawData);
route.put("/updateid/:id", controller.update);
route.delete("/delte/:id", controller.delte);

module.exports = route;

// 68b476cf8d6ddfea2ffd1b81
