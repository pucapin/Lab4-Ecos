const {
  getAllUsers,
  getUserDataDB,
  createUserInDB,
  updateUserInDb,
  deleteUserInDb,
} = require("../db/users.db");

const getUsers = async (req, res) => {
  const users = await getAllUsers();
  res.send(users);
};

const getUsersData = async (req, res) => {
  try {
    const data = await getUserDataDB();
    res.json(data);
  } catch (err) {
    console.error("Error en getUsersData:", err);
    res.status(500).json({ error: err.message });
  }
};

const createUser = async (req, res) => {
  const { name } = req.body;
  const response = await createUserInDB({ name });
  res.send(response);
};

const updateUser = async (req, res) => {
  const { name } = req.body;
  const { id: userId } = req.params;
  const response = await updateUserInDb({ name }, userId);
  res.send(response);
};

const deleteUser = async (req, res) => {
  const { id: userId } = req.params;
  const response = await deleteUserInDb(userId);
  res.send(response);
};

module.exports = {
  getUsers,
  getUsersData,
  createUser,
  updateUser,
  deleteUser,
};