const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user");

// GET /register
router.get("/register", (req, res) => {
  if (req.isAuthenticated()) return res.redirect("/phones");
  res.render("register", { error: null });
});

// POST /register
router.post("/register", async (req, res) => {
  const { phoneNumber, password, gender, monthlyIncome } = req.body;

  // Manual validation
  if (!phoneNumber || !password || !gender) {
    return res.render("register", {
      error: "Phone number, password, and gender are required.",
    });
  }

  if (password.length < 6) {
    return res.render("register", {
      error: "Password must be at least 6 characters.",
    });
  }

  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(phoneNumber)) {
    return res.render("register", {
      error: "Enter a valid phone number (10–15 digits).",
    });
  }

  try {
    const existing = await User.findOne({ phoneNumber });
    if (existing) {
      return res.render("register", {
        error: "An account with this phone number already exists.",
      });
    }

    const user = new User({
      phoneNumber,
      password,
      gender,
      monthlyIncome: monthlyIncome ? Number(monthlyIncome) : undefined,
    });

    await user.save();

    req.login(user, (err) => {
      if (err) return res.render("register", { error: "Login after register failed." });
      res.redirect("/phones");
    });
  } catch (err) {
    const message =
      err.code === 11000
        ? "Phone number already registered."
        : err.message || "Registration failed.";
    res.render("register", { error: message });
  }
});

// GET /login
router.get("/login", (req, res) => {
  if (req.isAuthenticated()) return res.redirect("/phones");
  res.render("login", { error: null });
});

// POST /login
router.post("/login", (req, res, next) => {
  const { phoneNumber, password } = req.body;

  if (!phoneNumber || !password) {
    return res.render("login", { error: "Phone number and password are required." });
  }

  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.render("login", { error: info?.message || "Login failed." });

    req.login(user, (err) => {
      if (err) return next(err);
      res.redirect("/phones");
    });
  })(req, res, next);
});

// POST /logout
router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect("/login");
  });
});

module.exports = router;
