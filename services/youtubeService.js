const axios = require("axios");

class YouTubeService {
  async search(query) {
    const apiKey = process.env.YOUTUBE_API_KEY;
    if (!apiKey) throw new Error("Missing YOUTUBE_API_KEY in .env");

    const res = await axios.get("https://www.googleapis.com/youtube/v3/search", {
      params: {
        key: apiKey,
        part: "snippet",
        q: query,
        type: "video",
        maxResults: 10,
        safeSearch: "strict",
      },
    });

    return res.data.items.map((item) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      thumb: item.snippet.thumbnails?.medium?.url || "",
      channelTitle: item.snippet.channelTitle,
    }));
  }
}

module.exports = new YouTubeService();
