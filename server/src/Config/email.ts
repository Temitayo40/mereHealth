import nodemailer from "nodemailer";
// import sgMail from "@sendgrid/mail";

// sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

// export const sendMail = async (to: string, subject: string, html: string) => {
//   const msg = {
//     to,
//     from: process.env.SENDGRID_FROM_EMAIL!,
//     subject,
//     html,
//   };

//   await sgMail.send(msg);
// };

// export const transporter = nodemailer.createTransport({
//   host: process.env.EMAIL_HOST,
//   port: Number(process.env.EMAIL_PORT),
//   secure: false,
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

let transporter: any;

// (async () => {
//   const testAccount = await nodemailer.createTestAccount();

//   transporter = nodemailer.createTransport({
//     host: testAccount.smtp.host,
//     port: testAccount.smtp.port,
//     secure: testAccount.smtp.secure,
//     auth: {
//       user: testAccount.user,
//       pass: testAccount.pass,
//     },
//   });
// })();

export const sendEmail = async (to: string, subject: string, html: string) => {
  // await transporter.verify();
  // console.log("SMTP connection verified");
  // const info = await transporter.sendMail({
  //   from: `"Hertmere" <${process.env.EMAIL_USER}>`,
  //   to,
  //   subject,
  //   html,
  // });
  // console.log("Email sent:", info.messageId);
  // const previewUrl = nodemailer.getTestMessageUrl(info);
  // console.log("Preview URL:", previewUrl);
  // return info;
};
