const {
  getPostsByTitleDB
} = require("../db/posts.db");

const getPostsByTitle = async (req, res) => {
  try {
    const {title} = req.params;
    const posts = await getPostsByTitleDB(title);
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getPostsByTitle
};