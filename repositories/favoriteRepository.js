const db = require("../config/db");
const Favorite = require("../models/favorite");

class FavoriteRepository {
  listByUserId(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM Favorites WHERE userId = ? ORDER BY createdAt DESC`,
        [userId],
        (err, rows) => {
          if (err) return reject(err);
          resolve(rows.map((r) => new Favorite(r)));
        }
      );
    });
  }

  add({ userId, videoId, videoTitle, videoThumb }) {
    const createdAt = new Date().toISOString();
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT OR IGNORE INTO Favorites (userId, videoId, videoTitle, videoThumb, createdAt)
         VALUES (?, ?, ?, ?, ?)`,
        [userId, videoId, videoTitle, videoThumb || null, createdAt],
        (err) => (err ? reject(err) : resolve())
      );
    });
  }

  remove({ userId, videoId }) {
    return new Promise((resolve, reject) => {
      db.run(
        `DELETE FROM Favorites WHERE userId = ? AND videoId = ?`,
        [userId, videoId],
        (err) => (err ? reject(err) : resolve())
      );
    });
  }
}

module.exports = new FavoriteRepository();
