const favoriteService = require("../services/favoriteService");

class FavoriteController {
  async add(req, res) {
    const userId = req.session.user.id;
    const { videoId, title, thumb, q } = req.body;

    await favoriteService.add(userId, { videoId, title, thumb });
    res.redirect("/videos?q=" + encodeURIComponent(q || ""));
  }

  async remove(req, res) {
    const userId = req.session.user.id;
    const { videoId, q } = req.body;

    await favoriteService.remove(userId, videoId);
    res.redirect("/videos?q=" + encodeURIComponent(q || ""));
  }
}

module.exports = new FavoriteController();
