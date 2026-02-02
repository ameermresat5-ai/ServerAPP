class Favorite {
  constructor({ id, userId, videoId, videoTitle, videoThumb, createdAt }) {
    this.id = id;
    this.userId = userId;
    this.videoId = videoId;
    this.videoTitle = videoTitle;
    this.videoThumb = videoThumb;
    this.createdAt = createdAt;
  }
}

module.exports = Favorite;
