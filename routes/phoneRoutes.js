const express = require("express");
const router = express.Router();
const Phone = require("../models/phone");
const User = require("../models/user");

// Auth middleware
function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect("/login");
}

// GET /phones — list all phones with owner populated
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const phones = await Phone.find().populate("owner", "phoneNumber gender").sort({ createdAt: -1 });
    res.render("phones", { phones, error: null, success: null });
  } catch (err) {
    res.render("phones", { phones: [], error: "Failed to load phones.", success: null });
  }
});

// POST /phones/new — create phone
router.post("/new", isAuthenticated, async (req, res) => {
  const { phoneName, price, isIOS } = req.body;

  const renderError = async (message) => {
    const phones = await Phone.find().populate("owner", "phoneNumber gender").sort({ createdAt: -1 });
    return res.render("phones", { phones, error: message, success: null });
  };

  // Manual validation
  if (!phoneName || phoneName.trim() === "") {
    return renderError("Phone name is required.");
  }

  if (!price || isNaN(price) || Number(price) < 0) {
    return renderError("A valid price is required.");
  }

  try {
    const phone = new Phone({
      phoneName: phoneName.trim(),
      price: Number(price),
      isIOS: isIOS === "on" || isIOS === "true",
      owner: req.user._id,
    });

    const saved = await phone.save();

    // Link phone to user
    await User.findByIdAndUpdate(req.user._id, { $push: { phones: saved._id } });

    const phones = await Phone.find().populate("owner", "phoneNumber gender").sort({ createdAt: -1 });
    res.render("phones", { phones, error: null, success: `"${saved.phoneName}" added successfully!` });
  } catch (err) {
    return renderError(err.message || "Failed to create phone.");
  }
});

// POST /phones/:id/delete — delete phone
router.post("/:id/delete", isAuthenticated, async (req, res) => {
  try {
    const phone = await Phone.findById(req.params.id);
    if (!phone) {
      const phones = await Phone.find().populate("owner", "phoneNumber gender").sort({ createdAt: -1 });
      return res.render("phones", { phones, error: "Phone not found.", success: null });
    }

    await Phone.findByIdAndDelete(req.params.id);

    // Remove ref from user
    await User.findByIdAndUpdate(phone.owner, { $pull: { phones: phone._id } });

    const phones = await Phone.find().populate("owner", "phoneNumber gender").sort({ createdAt: -1 });
    res.render("phones", { phones, error: null, success: `"${phone.phoneName}" deleted.` });
  } catch (err) {
    const phones = await Phone.find().populate("owner", "phoneNumber gender").sort({ createdAt: -1 });
    res.render("phones", { phones, error: "Failed to delete phone.", success: null });
  }
});

module.exports = router;
