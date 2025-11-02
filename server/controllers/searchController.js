const Search = require("../models/Search");
const axios = require("axios");

exports.searchImages = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const { term } = req.body;
    const userId = req.user.id;

    if (!term || term.trim() === "") {
      return res.status(400).json({ error: "Search term is required" });
    }

    // Save search
    await new Search({ userId, term: term.trim(), timestamp: new Date() }).save();

    // Fetch from Unsplash API
    const response = await axios.get(`https://api.unsplash.com/search/photos`, {
      params: { query: term, per_page: 20 },
      headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` }
    });

    const images = response.data.results.map(r => ({
      id: r.id,
      url: r.urls.small,
      alt: r.alt_description || term
    }));

    res.json({
      message: `You searched for '${term}' -- ${images.length} results.`,
      images
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ error: "Failed to search images" });
  }
};
