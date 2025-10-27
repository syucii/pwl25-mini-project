import { Router } from "express";
import { EventController } from "../controllers/eventController.js";
import { requireFields, numericFields, dateField } from "../middleware/validate.js";

const router = Router();

const required = requireFields(["title", "location", "event_date", "ticket_price", "seats"]);
const numeric = numericFields(["ticket_price", "seats"]);
const dateCheck = dateField("event_date");

router.get("/events", EventController.getAll); 
router.get("/events/:id", EventController.getById);
router.post("/events", required, numeric, dateCheck, EventController.create);
router.put("/events/:id", required, numeric, dateCheck, EventController.update);
router.delete("/events/:id", EventController.remove);

export default router;
