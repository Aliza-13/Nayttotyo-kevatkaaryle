const express = require("express");
const router = express.Router();

const locations = require("../data/locations");

router.get("/", (request, response) => {
  response.json(locations);
});

module.exports = router;
