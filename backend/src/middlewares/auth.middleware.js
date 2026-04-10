function requireLogin(req, res, next) {
  if (!req.session.username) {
    return res.status(401).json({
      message: "Bạn chưa đăng nhập",
      redirectTo: "/login",
    });
  }

  return next();
}

module.exports = {
  requireLogin,
};
