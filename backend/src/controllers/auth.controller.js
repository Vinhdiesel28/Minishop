function getLoginInstruction(req, res) {
  return res.json({
    message: "Dùng POST /login để đăng nhập",
  });
}

function login(req, res) {
  const username = String(req.body.username || "").trim();

  if (!username) {
    return res.status(400).json({
      message: "Username không được để trống.",
    });
  }

  req.session.username = username;
  req.session.loginTime = new Date().toISOString();
  req.session.profileViews = 0;

  return res.json({
    message: "Đăng nhập thành công",
    username,
    loginTime: req.session.loginTime,
  });
}

function logout(req, res) {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({
      message: "Đăng xuất thành công",
      redirectTo: "/login",
    });
  });
}

module.exports = {
  getLoginInstruction,
  login,
  logout,
};
