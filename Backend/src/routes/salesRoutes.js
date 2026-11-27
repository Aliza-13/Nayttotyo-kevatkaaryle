const express = require("express");
const router = express.Router();

const nextSale = require("../data/sales");

router.get("/next", (request, response) => {
  response.json(nextSale);
});

module.exports = router;
