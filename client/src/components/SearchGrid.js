import React, { useState } from "react";
import { motion } from "framer-motion";

export default function SearchGrid({ images }) {
  const [selected, setSelected] = useState([]);

  const toggleSelect = (imgId) => {
    setSelected((prev) =>
      prev.includes(imgId) ? prev.filter(id => id !== imgId) : [...prev, imgId]
    );
  };

  if (images.length === 0) {
    return (
      <div style={{
        textAlign: "center",
        padding: "40px",
        color: "#666",
        fontStyle: "italic"
      }}>
        No images to display. Search for something to see results here.
      </div>
    );
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <div style={{
        margin: "16px 0",
        padding: "10px",
        backgroundColor: "#f8f9fa",
        borderRadius: "8px",
        textAlign: "center",
        fontWeight: "bold",
        color: "#333"
      }}>
        Selected {selected.length} of {images.length} images
      </div>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "16px",
        marginBottom: "20px"
      }}>
        {images.map(img => (
          <motion.div
            key={img.id}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              border: selected.includes(img.id) ? "3px solid #0077ff" : "2px solid #eee",
              boxShadow: selected.includes(img.id)
                ? "0 4px 12px rgba(0, 119, 255, 0.3)"
                : "0 2px 4px rgba(0,0,0,0.1)"
            }}
            style={{
              padding: 8,
              borderRadius: 12,
              cursor: "pointer",
              backgroundColor: "white",
              overflow: "hidden",
              transition: "all 0.3s ease"
            }}
            onClick={() => toggleSelect(img.id)}
          >
            <div style={{ position: "relative" }}>
              <img
                src={img.url}
                alt={img.alt}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: 8
                }}
              />
              <div style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                backgroundColor: selected.includes(img.id) ? "#0077ff" : "rgba(255,255,255,0.9)",
                borderRadius: "50%",
                width: "24px",
                height: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid white",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
              }}>
                <input
                  type="checkbox"
                  checked={selected.includes(img.id)}
                  readOnly
                  style={{
                    width: "12px",
                    height: "12px",
                    cursor: "pointer"
                  }}
                />
              </div>
            </div>
            <div style={{
              padding: "8px 0",
              textAlign: "center",
              fontSize: "0.9em",
              color: "#666"
            }}>
              {img.alt}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
