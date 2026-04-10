const SESSION_SECRET = process.env.SESSION_SECRET || "minishop-secret-key";

const sessionConfig = {
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000,
  },
};

module.exports = sessionConfig;
