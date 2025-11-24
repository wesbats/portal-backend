import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import protectedRoutes from "./routes/protected.routes";

const app = express();
app.use(cors());
app.use(express.json());

//rotas publicas
app.get("/", (req, res) => {
  res.json({ msg: "API online!" });
});
app.use("/auth", authRoutes);

//rotas protegidas
app.use("/protected", protectedRoutes);

app.use((err, res) => {
  console.error("Erro:", err);
  res.status(500).json({ error: "Erro interno no servidor" });
});

app.listen(3333, () => {
  console.log("Server running on http://localhost:3333");
});
