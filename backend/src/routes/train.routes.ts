import { Router } from "express";
import { getTrains } from "../controllers/train.controller";

const router = Router();

router.get("/", getTrains);

export default router;