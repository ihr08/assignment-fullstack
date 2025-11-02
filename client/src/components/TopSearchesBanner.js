import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TopSearchesBanner() {
  const [topSearches, setTopSearches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopSearches();
  }, []);

  const fetchTopSearches = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/history/top-searches`);
      setTopSearches(response.data);
    } catch (error) {
      console.error("Failed to fetch top searches:", error);
      // Fallback to example data if API fails
      setTopSearches(["A.T.O", "Mansa Moosa", "Netflix", "One Piece", "Github"]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        padding: 16,
        background: "#f5f7ff",
        marginBottom: 16,
        fontWeight: 700,
        textAlign: "center"
      }}>
        Loading top searches...
      </div>
    );
  }

  return (
    <div style={{
      padding: 16,
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      marginBottom: 16,
      fontWeight: 700,
      color: "white",
      borderRadius: "8px",
      textAlign: "center"
    }}>
      Top Searches: {topSearches.length > 0 ? topSearches.join(" | ") : "No searches yet"}
    </div>
  );
}
