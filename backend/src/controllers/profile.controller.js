const { getThemeFromCookie } = require("./theme.controller");

function getProfile(req, res) {
  req.session.profileViews = (req.session.profileViews || 0) + 1;

  return res.json({
    username: req.session.username,
    loginTime: req.session.loginTime,
    profileViews: req.session.profileViews,
    theme: getThemeFromCookie(req),
  });
}

module.exports = {
  getProfile,
};
