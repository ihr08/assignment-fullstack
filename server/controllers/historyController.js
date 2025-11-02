const Search = require("../models/Search");

exports.userHistory = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const userId = req.user.id;
    const history = await Search.find({ userId }).sort({ timestamp: -1 }).limit(10);
    res.json(history.map(h => ({
      term: h.term,
      date: h.timestamp.toISOString().slice(0, 16).replace("T", " ")
    })));
  } catch (error) {
    console.error("History error:", error);
    res.status(500).json({ error: "Failed to fetch search history" });
  }
};

exports.topSearches = async (req, res) => {
  try {
    const topSearches = await Search.aggregate([
      {
        $group: {
          _id: "$term",
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 5
      }
    ]);

    res.json(topSearches.map(item => item._id));
  } catch (error) {
    console.error("Top searches error:", error);
    res.status(500).json({ error: "Failed to fetch top searches" });
  }
};
