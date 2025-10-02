const express = require("express");
const {
  getDescendingOrders
} = require("../controllers/orders.controller");
const router = express.Router();

router.get("/descending", getDescendingOrders); // Obtener orders en orden descendiente


module.exports = router;
