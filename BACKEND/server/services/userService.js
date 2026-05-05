const supabase = require("../config/supabase");

const fetchUsers = async () => {
  const { data, error } = await supabase
    .from("users")
    .select("*");

  if (error) throw error;

  return data;
};

module.exports = { fetchUsers };