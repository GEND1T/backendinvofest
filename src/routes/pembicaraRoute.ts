import express from "express";
import { getpembicara, createpembicara, getpembicaraById, updatePembicaraById, delatePembicaraById } from "../controllers/pembicaraController";

const router = express.Router();

router.get("/", getpembicara);
router.post("/", createpembicara);
router.get("/:id", getpembicaraById);
router.put("/:id", updatePembicaraById);
router.delete("/:id", delatePembicaraById);

export default router;
