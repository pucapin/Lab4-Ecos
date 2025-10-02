const express = require("express");
const {
  getProducts,
  getProductsLessThan,
  getProductsByCategoryPrice,
} = require("../controllers/products.controller");
const router = express.Router();

router.get("/", getProducts); // obtener todos los productos
router.get("/:category/:price", getProductsByCategoryPrice); // obtener todos los productos
router.post("/filterprice", getProductsLessThan); // Pregunta: Como usar querys con esta arquitectura // Obtener productos menores a 50


module.exports = router;