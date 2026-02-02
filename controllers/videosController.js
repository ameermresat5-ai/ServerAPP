const youTubeService = require("../services/youtubeService");
const favoriteService = require("../services/favoriteService");

class VideosController {
  async show(req, res) {
    const user = req.session.user;
    const q = (req.query.q || "").trim();

    let results = [];
    let favorites = [];
    let error = null;

    // favorites from DB
    try {
      favorites = await favoriteService.list(user.id);
    } catch (err) {
      error = "Failed to load favorites: " + err.message;
      favorites = [];
    }

    // youtube results
    if (q) {
      try {
        results = await youTubeService.search(q);
      } catch (err) {
        error = err.message;
        results = [];
      }
    }

    res.render("videos", { user, q, results, favorites, error });
  }
}

module.exports = new VideosController();
