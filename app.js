// Load .env locally (Render uses Environment variables, so it's fine there too)
require("dotenv").config();

const express = require("express");
const path = require("path");
const sessionMiddleware = require("./config/session");

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const videosRoutes = require("./routes/videosRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");

const app = express();

// ✅ IMPORTANT for Render/HTTPS (sessions behind proxy)
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// static files (optional)
app.use(express.static(path.join(__dirname, "public")));

// body parsing
app.use(express.urlencoded({ extended: true }));

// sessions
app.use(sessionMiddleware);

// make user available in views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// routes
app.use(authRoutes);
app.use(dashboardRoutes); // GET /
app.use(videosRoutes);    // GET /videos
app.use(favoriteRoutes);  // POST /favorites/add, /favorites/remove

// fallback
app.use((req, res) => {
  res.status(404).send("Not Found");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
