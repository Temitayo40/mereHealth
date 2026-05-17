import { Link } from "wouter";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
// import { useSubscribeNewsletter } from "@workspace/api-client-react";
// import { toast } from "sonner";

export default function Footer() {
  const [email, setEmail] = useState("");
  // const subscribe = useSubscribeNewsletter({
  //   mutation: {
  //     onSuccess: () => {
  //       toast.success("You're now on our newsletter.");
  //       setEmail("");
  //     },
  //     onError: () => {
  //       toast.error("Subscription failed. Please try again.");
  //     },
  //   },
  // });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // if (email) subscribe.mutate({ data: { email } });
  };

  return (
    <footer className="bg-[hsl(215,35%,12%)] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <div className="text-xl font-bold tracking-tight">
                Hertsmere Valley
              </div>
              <div className="text-[hsl(182,65%,55%)] text-xs font-medium uppercase tracking-widest">
                Care Services
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              CQC-regulated healthcare staffing agency providing nurses and care
              workers to hospitals, care homes, and communities across London.
            </p>
            <div className="inline-block bg-[hsl(182,65%,35%)]/20 border border-[hsl(182,65%,35%)]/30 text-[hsl(182,65%,65%)] text-xs px-3 py-1 rounded-full font-medium">
              CQC Regulated
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-300 mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                ["Staffing Solutions", "/services/staffing-solution"],
                ["Dementia Care", "/services/dementia-care"],
                ["Palliative Care", "/services/palliative-care"],
                [
                  "Personal & Complex Care",
                  "/services/personal-and-complex-care",
                ],
                ["Live-in Care", "/services/live-in-care"],
                [
                  "Overnight & Respite",
                  "/services/overnight-respite-emergency",
                ],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-[hsl(182,65%,55%)] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-300 mb-4">
              Information
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                ["About Us", "/about-us"],
                ["Why Choose Us", "/about-us/why-choose-us"],
                ["Accreditation", "/about-us/accreditation"],
                ["Quality Assurance", "/about-us/quality-assurance"],
                ["Careers", "/candidates"],
                ["FAQ", "/useful-info/faq"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-[hsl(182,65%,55%)] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-300 mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-gray-400 mb-6">
              <li className="flex gap-2">
                <MapPin
                  size={15}
                  className="text-[hsl(182,65%,55%)] shrink-0 mt-0.5"
                />
                <span>9 Bell Lane, Hendon, London NW4 2BP</span>
              </li>
              <li className="flex gap-2">
                <Phone
                  size={15}
                  className="text-[hsl(182,65%,55%)] shrink-0 mt-0.5"
                />
                <div>
                  <a
                    href="tel:+442034173536"
                    className="hover:text-white block"
                  >
                    +44 203 417 3536
                  </a>
                  <a
                    href="tel:+442089535759"
                    className="hover:text-white block"
                  >
                    +44 208 953 5759
                  </a>
                </div>
              </li>
              <li className="flex gap-2">
                <Mail
                  size={15}
                  className="text-[hsl(182,65%,55%)] shrink-0 mt-0.5"
                />
                <a
                  href="mailto:admin@hertsmerevalleycare.co.uk"
                  className="hover:text-white break-all"
                >
                  admin@hertsmerevalleycare.co.uk
                </a>
              </li>
              <li className="flex gap-2">
                <Clock
                  size={15}
                  className="text-[hsl(182,65%,55%)] shrink-0 mt-0.5"
                />
                <span>Mon–Fri: 9am–5pm (24/7 on-call)</span>
              </li>
            </ul>

            <div>
              <p className="text-xs text-gray-400 mb-2">
                Subscribe to our newsletter
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[hsl(182,65%,55%)]"
                  data-testid="input-newsletter-email"
                  required
                />
                <button
                  type="submit"
                  // disabled={subscribe.isPending}
                  className="bg-[hsl(182,65%,35%)] hover:bg-[hsl(182,65%,30%)] text-white text-sm px-3 py-2 rounded-lg font-medium transition-colors disabled:opacity-60"
                  data-testid="button-newsletter-subscribe"
                >
                  {"Join"}
                  {/* {subscribe.isPending ? "..." : "Join"} */}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} Hertsmere Valley Care Services Limited.
            All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="/useful-info/compliance"
              className="hover:text-gray-300 transition-colors"
            >
              Compliance
            </Link>
            <Link
              href="/useful-info/human-trafficking-statement"
              className="hover:text-gray-300 transition-colors"
            >
              Modern Slavery
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
