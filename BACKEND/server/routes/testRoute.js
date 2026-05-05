const supabase = require("./config/supabase");

app.get("/test-db", async (req, res) => {
  const { data, error } = await supabase.from("your_table").select("*");

  res.json({ data, error });
});