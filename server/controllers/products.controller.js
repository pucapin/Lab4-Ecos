const {
  getAllProducts,
  getProductsLessThanDB,
  getProductsByCategoryPriceDB
} = require("../db/products.db");

const getProducts = async (req, res) => {
  const products = await getAllProducts();
  res.send(products);
};

const getProductsLessThan = async (req, res) => {
  try {
    const { number } = req.body; 
    const filtered = await getProductsLessThanDB(number);
    res.json(filtered);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const getProductsByCategoryPrice = async (req, res) => {
  try {
    const { price, category } = req.params; 
    const filtered = await getProductsByCategoryPriceDB(price, category);
    res.json(filtered);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};



module.exports = {
  getProducts,
  getProductsLessThan,
  getProductsByCategoryPrice
};