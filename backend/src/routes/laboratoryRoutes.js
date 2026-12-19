import { Router } from "express";
import { fetchAll } from "../controllers/laboratoryController.js";

const router = Router();

router.get("/laboratories", fetchAll);

export default router;
