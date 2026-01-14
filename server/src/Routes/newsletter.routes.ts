import { Router } from "express";
import { subscribeNewsletter } from "../Controllers/newsletter.controller";

const router = Router();

router.post("/", subscribeNewsletter);

export default router;
