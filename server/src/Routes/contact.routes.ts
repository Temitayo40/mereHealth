import express from "express";
import {
  GetAllContacts,
  SubmitContactForm,
} from "../Controllers/contact.controller";

const router = express.Router();

router.post("/", SubmitContactForm);
router.get("/", GetAllContacts);

export default router;
