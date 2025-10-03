const express = require("express");
const {
  getProducts,
  getProductsLessThan,
  getProductsByCategoryPrice,
  getTenProducts,
  getUserProducts,
} = require("../controllers/products.controller");
const router = express.Router();

router.get("/", getProducts); // obtener todos los productos
router.get("/:category/:price", getProductsByCategoryPrice); // obtener todos los productos
router.post("/filterprice", getProductsLessThan); // Pregunta: Como usar querys con esta arquitectura // Obtener productos menores a 50
router.get("/ten", getTenProducts); // Query o params? :(
router.get("/:userID", getUserProducts); 



module.exports = router;