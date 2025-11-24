import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/me", authMiddleware, (req, res) => {
  res.json({
    message: "Acesso liberado!",
    user: (req as any).user,
  });
});

export default router;
