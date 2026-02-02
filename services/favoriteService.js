const favoriteRepo = require("../repositories/favoriteRepository");

class FavoriteService {
  list(userId) {
    return favoriteRepo.listByUserId(userId);
  }

  add(userId, { videoId, title, thumb }) {
    return favoriteRepo.add({
      userId,
      videoId,
      videoTitle: title,
      videoThumb: thumb,
    });
  }

  remove(userId, videoId) {
    return favoriteRepo.remove({ userId, videoId });
  }
}

module.exports = new FavoriteService();
