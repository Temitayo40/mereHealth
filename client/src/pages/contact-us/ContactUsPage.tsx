import React from "react";
import axios from "./../../config/axios";
import { toast } from "react-toastify";
export default function ContactUsPage() {
  const [contacts, setContacts] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [newsLetterEmail, setNewsLetterEmail] = React.useState("");

  const handleContactChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setContacts((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitContactForm = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    console.log("Submitting contact form:", contacts);
    try {
      const response = await axios.post("/api/contact", contacts);
      toast.success(response.data.message || "Message sent successfully!");
      setContacts({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Please try again.");
    }
  };
  const handleSubmitNewsLetter = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    console.log("Submitting newsletter:", newsLetterEmail);

    try {
      const response = await axios.post("/api/newsLetter", {
        email: newsLetterEmail,
      });
      console.log("Response:", response.data);
      toast.success("Subscribed successfully!");
      setNewsLetterEmail("");
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Subscription failed. Please try again."
        );
      } else {
        toast.error("Subscription failed. Please try again.");
      }
    }
  };
  return (
    <main className="bg-gray-50">
      {/* ================= HEADER INFO ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 space-y-4 text-gray-700">
          <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>

          <p className="font-medium">Hertsmere Valley Care Services Limited</p>

          <p>No 9 Bell Lane, Hendon, London, United Kingdom, NW4 2BP</p>

          <p>
            T: +44 203 417 3536, +44 208 953 5759 <br />
            M: 07436 793752
          </p>

          <p>
            Email:{" "}
            <a
              href="mailto:admin@hertsmerevalleycare.co.uk"
              className="text-indigo-600 underline underline-offset-4"
            >
              admin@hertsmerevalleycare.co.uk
            </a>
            ,{" "}
            <a
              href="mailto:loveth@hertsmerevalleycare.co.uk"
              className="text-indigo-600 underline underline-offset-4"
            >
              loveth@hertsmerevalleycare.co.uk
            </a>
          </p>
        </div>
      </section>

      {/* ================= MAIN GRID ================= */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-4 grid gap-10 md:grid-cols-2">
          {/* ================= SEND MESSAGE ================= */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-linear-to-r from-indigo-600 to-indigo-500 px-6 py-4 rounded-t-xl">
              <h2 className="text-white text-lg font-semibold">
                Send Us a Message
              </h2>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmitContactForm}
              className="p-6 space-y-6 bg-white rounded-xl shadow-sm"
            >
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={contacts.name}
                  onChange={handleContactChange}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm
                 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/30
                 outline-none transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={contacts.email}
                  onChange={handleContactChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm
                 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/30
                 outline-none transition"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Subject"
                  value={contacts.subject}
                  onChange={handleContactChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm
                 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/30
                 outline-none transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={5}
                  name="message"
                  required
                  placeholder="Write your message..."
                  value={contacts.message}
                  onChange={handleContactChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm
                 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/30
                 outline-none transition resize-none"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white
               hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-600/40
               transition"
              >
                Submit Message
              </button>
            </form>
          </div>

          {/* ================= OPENING TIMES & NEWSLETTER ================= */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-linear-to-r from-indigo-600 to-indigo-500 px-6 py-4">
              <h2 className="text-white text-lg font-semibold">
                Opening Times
              </h2>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">
              {/* Opening Times */}
              <div className="space-y-3 text-gray-800 font-medium">
                <p>Monday: 9:00am – 5:00pm</p>
                <p>Tuesday: 9:00am – 5:00pm</p>
                <p>Wednesday: 9:00am – 5:00pm</p>
                <p>Thursday: 9:00am – 5:00pm</p>
                <p>Friday: 9:00am – 5:00pm</p>
              </div>

              {/* Divider */}
              <div className="border-t border-dashed border-gray-200" />

              {/* Newsletter */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Newsletter
                </h3>

                <p className="text-gray-600 text-sm">
                  Enter your email to subscribe to our newsletter.
                </p>

                <form
                  className="flex items-center gap-2"
                  onSubmit={handleSubmitNewsLetter}
                >
                  <input
                    type="email"
                    name="newsLetterEmail"
                    placeholder="Your email address"
                    value={newsLetterEmail}
                    onChange={(e) => setNewsLetterEmail(e.target.value)}
                    className="flex-1 h-11 rounded-lg border border-gray-300 px-4 text-sm
                   placeholder-gray-400
                   focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20
                   transition"
                  />

                  <button
                    className="h-11 bg-indigo-600 text-white px-5 rounded-lg text-sm font-medium
                     hover:bg-indigo-700 active:scale-[0.97]
                     transition"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
