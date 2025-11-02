const express = require("express");
const passport = require("./passport");
const session = require("express-session");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const searchRoutes = require("./routes/searchRoutes");
const historyRoutes = require("./routes/historyRoutes");

const app = express();
app.use(bodyParser.json());
app.use(session({ secret: "your_secret", resave: false, saveUninitialized: false }));
app.use(passport.initialize());
app.use(passport.session());

// MongoDB connect
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    // Continue running the server even if MongoDB fails
  });

app.use("/api/auth", authRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/history", historyRoutes);

// Server listen
app.listen(5000, () => console.log("Server running on port 5000"));
