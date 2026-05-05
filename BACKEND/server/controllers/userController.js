const { fetchUsers } = require("../services/userService");

const getUsers = async (req, res) => {
  try {
    const data = await fetchUsers();
    res.json(data);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = { getUsers };