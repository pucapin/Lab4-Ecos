const {
  getAllProducts,
  getProductsLessThanDB,
  getProductsByCategoryPriceDB,
  getTenProductsDB,
  getUserProductsDB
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
const getTenProducts = async (req, res) => {
  try {
    const products = await getTenProductsDB();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
const getUserProducts = async (req, res) => {
  const { userID } = req.params;
  try {
    const products = await getUserProductsDB(userID);
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};



module.exports = {
  getProducts,
  getProductsLessThan,
  getProductsByCategoryPrice,
  getTenProducts,
  getUserProducts
};