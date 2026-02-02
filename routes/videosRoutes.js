const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth");
const videosController = require("../controllers/videosController");

router.get("/videos", requireAuth, (req, res) => videosController.show(req, res));

module.exports = router;
