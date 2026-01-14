import { Request, Response } from "express";
import { ContactPayload } from "../Types";
import { ContactModel } from "../Models/Contact";

export const SubmitContactForm = async (
  req: Request<{}, {}, ContactPayload>,
  res: Response
) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    await ContactModel.create({ name, email, subject, message });
    return res
      .status(201)
      .json({ message: "Contact form submitted successfully." });
  } catch (error) {
    console.log(error, "Error Submitting the contact form");
    res.status(500).json({ message: "Server Error" });
  }
};

export const GetAllContacts = async (req: Request, res: Response) => {
  try {
    const contacts = await ContactModel.find({});
    return res.status(200).json({ contacts });
  } catch (error) {
    console.log(error, "Error fetching contacts");
    res.status(500).json({ message: "Server Error" });
  }
};
