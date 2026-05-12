import express from "express";
import { getEvents, createEvent, getEventById, updateEventById, deleteEventById } from "../controllers/eventController";


const router = express.Router();

router.get("/", getEvents);
router.post("/", createEvent);
router.get("/:id", getEventById);
router.put("/:id", updateEventById);
router.delete("/:id", deleteEventById);

export default router;