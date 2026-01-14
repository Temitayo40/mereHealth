import { Request, Response } from "express";
import { NewsletterPayload } from "../Types";
import { NewsLetterModel } from "../Models/Newsletter";
import { sendEmail } from "../Config/email";
// import { sendMail } from "../Config/email";

export const subscribeNewsletter = async (
  req: Request<{}, {}, NewsletterPayload>,
  res: Response
) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  // const emailExists = await NewsLetterModel.findOne({ email });
  // if (emailExists) {
  //   return res.status(400).json({ message: "Email already subscribed" });
  // }

  try {
    // await new NewsLetterModel({ email }).save();

    sendEmail(
      email,
      "Welcome to Hertsmere Newsletter 🎉",
      `
        <h2>You're subscribed!</h2>
        <p>Thanks for subscribing to our newsletter.</p>
        <p>You'll now receive updates, news, and offers.</p>
        <br/>
        <small>If you didn't subscribe, you can ignore this email.</small>
      `
    ).catch((err) => {
      console.error("SendGrid email failed:", err);
    });

    res.status(201).json({ message: "Subscribed successfully" });
  } catch (error) {
    console.error(error, "Error creating newsletter");
    res.status(500).json({ message: "Server Error" });
  }
};
