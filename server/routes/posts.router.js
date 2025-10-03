const express = require("express");
const { getPostsByTitle } = require("../controllers/posts.controller");
const router = express.Router();

router.get("/:title", getPostsByTitle); // obtener posts por titulo


module.exports = router;