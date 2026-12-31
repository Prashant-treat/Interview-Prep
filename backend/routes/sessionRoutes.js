import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    createSession,
    getMySessions,
    getSessionById,
    deleteSession,
} from "../controllers/sessionController.js";

const router = express.Router();

router.post("/create", protect, createSession);
router.get("/my-sessions", protect, getMySessions);
router.get("/:id", protect, getSessionById);
router.delete("/:id", protect, deleteSession);

export default router;
