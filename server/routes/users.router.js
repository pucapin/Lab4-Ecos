const express = require("express");
const {
  createUser,
  getUsersData,
  getUsers,
  updateUser,
  deleteUser,
} = require("../controllers/users.controller");
const router = express.Router();

router.get("/users", getUsers);

router.get("/data", getUsersData);

router.post("/users", createUser);

router.patch("/users/:id", updateUser);

router.delete("/users/:id", deleteUser);

module.exports = router;