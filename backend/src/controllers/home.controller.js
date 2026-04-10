const { getThemeFromCookie } = require("./theme.controller");

function getHome(req, res) {
  const theme = getThemeFromCookie(req);
  const isLoggedIn = Boolean(req.session.username);

  return res.json({
    title: "Mini Profile App",
    message: isLoggedIn
      ? `Xin chào, ${req.session.username}`
      : "Bạn chưa đăng nhập",
    isLoggedIn,
    username: req.session.username || null,
    theme,
  });
}

module.exports = {
  getHome,
};
