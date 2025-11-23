import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ msg: "API online!" });
});

app.listen(3333, () => {
  console.log("Server running on http://localhost:3333");
});
