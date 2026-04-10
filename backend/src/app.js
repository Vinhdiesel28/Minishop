const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const sessionConfig = require("./config/session");
const routes = require("./routes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session(sessionConfig));

app.use(routes);

app.use((req, res) => {
  res.status(404).json({
    message: "Không tìm thấy endpoint",
  });
});

module.exports = app;
