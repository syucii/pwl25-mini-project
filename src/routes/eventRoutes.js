import { Router } from "express";
import { EventController } from "../controllers/eventController.js";
import { requireFields, numericFields, dateField } from "../middleware/validate.js";

const router = Router();

const required = requireFields(["title", "location", "event_date", "ticket_price", "seats"]);
const numeric = numericFields(["ticket_price", "seats"]);
const dateCheck = dateField("event_date");

router.get("/", EventController.getAll);
router.get("/:id", EventController.getById);
router.post("/", required, numeric, dateCheck, EventController.create);
router.put("/:id", required, numeric, dateCheck, EventController.update);
router.delete("/:id", EventController.remove);

export default router;
