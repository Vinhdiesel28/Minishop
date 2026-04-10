const express = require("express");

const { getHome } = require("../controllers/home.controller");
const { setTheme } = require("../controllers/theme.controller");
const {
  getLoginInstruction,
  login,
  logout,
} = require("../controllers/auth.controller");
const { getProfile } = require("../controllers/profile.controller");
const { requireLogin } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", getHome);
router.get("/set-theme/:theme", setTheme);
router.get("/login", getLoginInstruction);
router.post("/login", login);
router.get("/profile", requireLogin, getProfile);
router.get("/logout", logout);

module.exports = router;
