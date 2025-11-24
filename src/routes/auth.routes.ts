import { Router } from "express";
import { supabase } from "../config/supabase";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const { error } = await supabase
    .from("users")
    .insert([{ email, password: hash }]);

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Usuário criado" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error || !data)
    return res.status(400).json({ error: "Usuário não encontrado" });

  const match = await bcrypt.compare(password, data.password);
  if (!match) return res.status(401).json({ error: "senha incorreta" });

  const token = jwt.sign({ id: data.id }, process.env.JWT_SECRET!, {
    expiresIn: "1d",
  });

  res.json({ token });
});

export default router;
