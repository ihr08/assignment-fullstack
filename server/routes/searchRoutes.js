const express = require("express");
const router = express.Router();
const { searchImages } = require("../controllers/searchController");

router.post("/", searchImages);
module.exports = router;
