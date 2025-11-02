import React, { useState, useEffect } from "react";
import axios from "axios";
import TopSearchesBanner from "./components/TopSearchesBanner";
import SearchGrid from "./components/SearchGrid";
import HistorySidebar from "./components/HistorySidebar";
import AnimatedBackground from "./components/AnimatedBackground";
import FadeIn from "./animations/FadeInAnimation";

function App() {
  const [images, setImages] = useState([]);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/auth/user`, {
        withCredentials: true
      });
      setUser(response.data.user);
    } catch (error) {
      setUser(null);
    }
  };

  const handleLogin = (provider) => {
    window.location.href = `${process.env.REACT_APP_API_URL}/api/auth/${provider}`;
  };

  const handleLogout = async () => {
    try {
      await axios.get(`${process.env.REACT_APP_API_URL}/api/auth/logout`, {
        withCredentials: true
      });
      setUser(null);
      setImages([]);
      setSearchMessage("");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to search images");
      return;
    }
    if (!searchTerm.trim()) {
      alert("Please enter a search term");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/api/search`, {
        term: searchTerm.trim()
      }, { withCredentials: true });

      setImages(response.data.images);
      setSearchMessage(response.data.message);
    } catch (error) {
      console.error("Search error:", error);
      alert("Failed to search images. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatedBackground />
      <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "1200px", margin: "0 auto", padding: "20px", position: "relative", zIndex: 1 }}>
        {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ color: "#fff", marginBottom: "10px", textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>Image Search App</h1>
        {!user ? (
          <div>
            <p style={{ marginBottom: "15px", color: "#e0e0e0" }}>Please login to search images</p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                onClick={() => handleLogin("google")}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#4285f4",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Login with Google
              </button>
              <button
                onClick={() => handleLogin("facebook")}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#1877f2",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Login with Facebook
              </button>
              <button
                onClick={() => handleLogin("github")}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#333",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Login with GitHub
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ margin: 0, color: "#e0e0e0" }}>Welcome, {user.name}!</p>
            <button
              onClick={handleLogout}
              style={{
                padding: "8px 16px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Search Form */}
      {user && (
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for images..."
                style={{
                  padding: "12px",
                  width: "300px",
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderRadius: "5px",
                  fontSize: "16px",
                  backgroundColor: "rgba(255,255,255,0.9)",
                  color: "#333"
                }}
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: "12px 24px",
                  backgroundColor: loading ? "#ccc" : "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontSize: "16px"
                }}
              >
                {loading ? "Searching..." : "Search"}
              </button>
            </form>
          </div>
        </FadeIn>
      )}

      {/* Search Message */}
      {searchMessage && (
        <FadeIn>
          <div style={{
            textAlign: "center",
            marginBottom: "20px",
            padding: "10px",
            backgroundColor: "rgba(255,255,255,0.9)",
            borderRadius: "5px",
            color: "#333",
            backdropFilter: "blur(10px)"
          }}>
            {searchMessage}
          </div>
        </FadeIn>
      )}

      {/* Top Searches Banner */}
      <FadeIn>
        <TopSearchesBanner />
      </FadeIn>

      {/* Search Results */}
      <FadeIn>
        <SearchGrid images={images} />
      </FadeIn>

      {/* History Sidebar */}
      <HistorySidebar />
      </div>
    </>
  );
}

export default App;
