const express = require("express");
const router = express.Router();

const food = require("../data/food");

router.get("/", (request, response) => {
  response.json(food);
});

module.exports = router;
