import React, { useEffect, useState } from "react";
import axios from "axios";

export default function HistorySidebar() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/history`, {
        withCredentials: true
      });
      setHistory(response.data);
    } catch (error) {
      console.error("Failed to fetch history:", error);
      // If not authenticated, show empty history
      if (error.response?.status === 401) {
        setHistory([]);
      } else {
        // Fallback to example data if API fails
        setHistory([
          { term: "strainger thing season 5 ", date: "2025-10-29 14:10" },
          { term: "mansa moosa", date: "2025-10-28 17:22" }
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        background: "#fff",
        padding: 16,
        marginTop: 16,
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}>
        <h3 style={{ marginTop: 0, color: "#333" }}>Search History</h3>
        <p style={{ color: "#666" }}>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{
      background: "#fff",
      padding: 16,
      marginTop: 16,
      borderRadius: "8px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ marginTop: 0, color: "#333" }}>Search History</h3>
      {history.length === 0 ? (
        <p style={{ color: "#666", fontStyle: "italic" }}>
          No search history yet. Login and search for images to see your history here.
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {history.map((item, idx) => (
            <li
              key={idx}
              style={{
                padding: "8px 0",
                borderBottom: idx < history.length - 1 ? "1px solid #eee" : "none",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <span style={{ fontWeight: "bold", color: "#333" }}>{item.term}</span>
              <span style={{ color: "#666", fontSize: "0.9em" }}>{item.date}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
