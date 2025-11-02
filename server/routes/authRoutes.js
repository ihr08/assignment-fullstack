const express = require("express");
const passport = require("../passport");
const router = express.Router();

// Google OAuth routes
router.get("/google", (req, res, next) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || process.env.GOOGLE_CLIENT_ID === 'your_google_client_id' || process.env.GOOGLE_CLIENT_SECRET === 'your_google_client_secret') {
    return res.status(500).json({ error: "Google OAuth not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env" });
  }
  passport.authenticate("google", { scope: ["profile", "email"] })(req, res, next);
});
router.get("/google/callback", (req, res, next) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || process.env.GOOGLE_CLIENT_ID === 'your_google_client_id' || process.env.GOOGLE_CLIENT_SECRET === 'your_google_client_secret') {
    return res.status(500).json({ error: "Google OAuth not configured" });
  }
  passport.authenticate("google", { failureRedirect: "/" }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.redirect("/");
    req.logIn(user, (err) => {
      if (err) return next(err);
      res.redirect("http://localhost:3000");
    });
  })(req, res, next);
});

// Facebook OAuth routes
router.get("/facebook", (req, res, next) => {
  if (!process.env.FACEBOOK_APP_ID || !process.env.FACEBOOK_APP_SECRET || process.env.FACEBOOK_APP_ID === 'your_facebook_app_id' || process.env.FACEBOOK_APP_SECRET === 'your_facebook_app_secret') {
    return res.status(500).json({ error: "Facebook OAuth not configured. Please set FACEBOOK_APP_ID and FACEBOOK_APP_SECRET in .env" });
  }
  passport.authenticate("facebook", { scope: ["email"] })(req, res, next);
});
router.get("/facebook/callback", (req, res, next) => {
  if (!process.env.FACEBOOK_APP_ID || !process.env.FACEBOOK_APP_SECRET || process.env.FACEBOOK_APP_ID === 'your_facebook_app_id' || process.env.FACEBOOK_APP_SECRET === 'your_facebook_app_secret') {
    return res.status(500).json({ error: "Facebook OAuth not configured" });
  }
  passport.authenticate("facebook", { failureRedirect: "/" }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.redirect("/");
    req.logIn(user, (err) => {
      if (err) return next(err);
      res.redirect("http://localhost:3000");
    });
  })(req, res, next);
});

// GitHub OAuth routes
router.get("/github", (req, res, next) => {
  if (!process.env.GITHUB_CLIENT_ID || !process.env.GITHUB_CLIENT_SECRET || process.env.GITHUB_CLIENT_ID === 'your_github_client_id' || process.env.GITHUB_CLIENT_SECRET === 'your_github_client_secret') {
    return res.status(500).json({ error: "GitHub OAuth not configured. Please set GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in .env" });
  }
  passport.authenticate("github", { scope: ["user:email"] })(req, res, next);
});
router.get("/github/callback", (req, res, next) => {
  if (!process.env.GITHUB_CLIENT_ID || !process.env.GITHUB_CLIENT_SECRET || process.env.GITHUB_CLIENT_ID === 'your_github_client_id' || process.env.GITHUB_CLIENT_SECRET === 'your_github_client_secret') {
    return res.status(500).json({ error: "GitHub OAuth not configured" });
  }
  passport.authenticate("github", { failureRedirect: "/" }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.redirect("/");
    req.logIn(user, (err) => {
      if (err) return next(err);
      res.redirect("http://localhost:3000");
    });
  })(req, res, next);
});

// Logout route
router.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("http://localhost:3000");
  });
});

// Get current user
router.get("/user", (req, res) => {
  if (req.user) {
    res.json({ user: req.user });
  } else {
    res.json({ user: null });
  }
});

module.exports = router;
