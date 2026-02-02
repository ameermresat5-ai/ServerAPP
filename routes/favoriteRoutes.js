const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth");
const favoriteController = require("../controllers/favoriteController");

router.post("/favorites/add", requireAuth, (req, res) => favoriteController.add(req, res));
router.post("/favorites/remove", requireAuth, (req, res) => favoriteController.remove(req, res));

module.exports = router;
