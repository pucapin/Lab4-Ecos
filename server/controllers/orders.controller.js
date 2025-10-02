const {
  getDescendingOrdersDB
} = require("../db/orders.db");

const getDescendingOrders = async (req, res) => {
  try {
    const ordered = await getDescendingOrdersDB();
    res.json(ordered);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getDescendingOrders
};