import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Field, FieldError, FieldLabel } from "../components/ui/field";
import { Button } from "../components/ui/button";

import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
// import {
//   useSubmitContact,
//   useSubscribeNewsletter,
// } from "@workspace/api-client-react";
import { toast } from "sonner";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useSubmitContact, useSubscribeNewsletter } from "../hooks";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email required"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function ContactPage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const submitContact = useSubmitContact({
    mutation: {
      onSuccess: (data: { message: string }) => {
        toast.success("Message sent!", { description: data.message });
        form.reset();
      },
      onError: () => {
        toast.error("Error", {
          description: "Failed to send message. Please try again.",
        });
      },
    },
  });

  const subscribeNewsletter = useSubscribeNewsletter({
    mutation: {
      onSuccess: () => {
        toast.success("You are now subscribed to our newsletter.");
        setNewsletterEmail("");
      },
      onError: () => {
        toast.error("Subscription failed. Please try again.");
      },
    },
  });

  const onSubmit = (data: ContactFormData) => {
    submitContact.mutate({ data });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail)
      subscribeNewsletter.mutate({ data: { email: newsletterEmail } });
  };

  return (
    <main className="pt-28">
      <section className="bg-[hsl(215,35%,14%)] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[hsl(182,65%,55%)] text-sm font-semibold uppercase tracking-widest mb-3">
              Get In Touch
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">Contact Us</h1>
            <p className="text-gray-400 text-lg max-w-xl">
              We're available 24/7 to support your staffing and care needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact info strip */}
      <section className="bg-[hsl(182,65%,35%)] py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-white text-sm">
            <div className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 opacity-80" />
              <span>9 Bell Lane, Hendon, London NW4 2BP</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 opacity-80" />
              <div>
                <a href="tel:+442034173536" className="hover:underline block">
                  +44 203 417 3536
                </a>
                <a href="tel:+442089535759" className="hover:underline block">
                  +44 208 953 5759
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 opacity-80" />
              <a
                href="mailto:admin@hertsmerevalleycare.co.uk"
                className="hover:underline break-all"
              >
                admin@hertsmerevalleycare.co.uk
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={18} className="shrink-0 opacity-80" />
              <span>Mon–Fri 9am–5pm (24/7 on-call)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Info grid */}
      <section className="py-20 bg-[hsl(210,20%,98%)]">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          {/* Contact form */}
          <motion.div
            {...fadeUp}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="bg-[hsl(215,35%,14%)] px-6 py-4">
              <h2 className="text-white text-lg font-semibold">
                Send Us a Message
              </h2>
            </div>
            <div className="p-6">
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {/* Name */}
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    {...form.register("name")}
                    data-testid="input-contact-name"
                  />
                  <FieldError>{form.formState.errors.name?.message}</FieldError>
                </Field>

                {/* Email */}
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...form.register("email")}
                    data-testid="input-contact-email"
                  />
                  <FieldError>
                    {form.formState.errors.email?.message}
                  </FieldError>
                </Field>

                {/* Subject */}
                <Field>
                  <FieldLabel htmlFor="subject">Subject</FieldLabel>
                  <Input
                    id="subject"
                    placeholder="How can we help?"
                    {...form.register("subject")}
                    data-testid="input-contact-subject"
                  />
                  <FieldError>
                    {form.formState.errors.subject?.message}
                  </FieldError>
                </Field>

                {/* Message */}
                <Field>
                  <FieldLabel htmlFor="message">Message</FieldLabel>
                  <Textarea
                    id="message"
                    rows={5}
                    placeholder="Write your message..."
                    className="resize-none"
                    {...form.register("message")}
                    data-testid="textarea-contact-message"
                  />
                  <FieldError>
                    {form.formState.errors.message?.message}
                  </FieldError>
                </Field>

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full bg-[hsl(182,65%,35%)] hover:bg-[hsl(182,65%,30%)] text-white"
                  // disabled={submitContact.isPending}
                  data-testid="button-contact-submit"
                >
                  {"Send Message"}
                  {/* {submitContact.isPending ? "Sending..." : "Send Message"} */}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Opening hours */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-[hsl(215,35%,14%)] px-6 py-4">
                <h2 className="text-white text-lg font-semibold">
                  Opening Times
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-3 text-gray-700 text-sm font-medium mb-6">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(
                    (day) => (
                      <div
                        key={day}
                        className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0"
                      >
                        <span>{day}</span>
                        <span className="text-[hsl(182,65%,35%)]">
                          9:00am – 5:00pm
                        </span>
                      </div>
                    ),
                  )}
                </div>
                <div className="bg-[hsl(182,65%,35%)]/8 border border-[hsl(182,65%,35%)]/20 rounded-xl p-4 text-sm text-[hsl(182,65%,30%)] font-medium">
                  24/7 on-call support available outside office hours for urgent
                  care needs.
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-[hsl(215,35%,14%)] mb-2">
                Newsletter
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Stay updated with our latest news and care guidance.
              </p>
              <form className="flex gap-2" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="flex-1 h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:border-[hsl(182,65%,35%)] focus:ring-1 focus:ring-[hsl(182,65%,35%)]/30 transition"
                  data-testid="input-newsletter-contact"
                />
                <button
                  type="submit"
                  // disabled={subscribeNewsletter.isPending}
                  className="h-10 bg-[hsl(182,65%,35%)] hover:bg-[hsl(182,65%,30%)] text-white px-4 rounded-lg text-sm font-medium transition disabled:opacity-60"
                  data-testid="button-newsletter-contact"
                >
                  {"Subscribe"}
                  {/* {subscribeNewsletter.isPending ? "..." : "Subscribe"} */}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
