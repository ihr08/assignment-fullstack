const express = require("express");
const router = express.Router();
const { userHistory, topSearches } = require("../controllers/historyController");

router.get("/", userHistory);
router.get("/top-searches", topSearches);

module.exports = router;
