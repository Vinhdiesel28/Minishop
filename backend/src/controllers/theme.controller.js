function getThemeFromCookie(req) {
  return req.cookies.theme === "dark" ? "dark" : "light";
}

function setTheme(req, res) {
  const { theme } = req.params;

  if (theme !== "light" && theme !== "dark") {
    return res.status(400).json({
      message: "Theme không hợp lệ. Chỉ chấp nhận 'light' hoặc 'dark'.",
    });
  }

  res.cookie("theme", theme, {
    maxAge: 10 * 60 * 1000,
    httpOnly: false,
    sameSite: "lax",
  });

  return res.json({
    message: "Lưu theme thành công",
    theme,
    expiresInSeconds: 600,
  });
}

module.exports = {
  getThemeFromCookie,
  setTheme,
};
