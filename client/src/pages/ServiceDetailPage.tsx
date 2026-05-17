import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle, ArrowLeft, Phone } from "lucide-react";

const serviceData: Record<
  string,
  {
    title: string;
    subtitle: string;
    img: string;
    intro: string;
    points: string[];
    extra?: string;
  }
> = {
  "staffing-solution": {
    title: "Staffing Solutions",
    subtitle: "Rapid, reliable healthcare staffing at short notice.",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop",
    intro:
      "Hertsmere Valley Care Services provides a comprehensive staffing solution to healthcare organisations across London. We can mobilise qualified nurses and healthcare assistants within hours to cover planned and emergency staffing requirements.",
    points: [
      "Registered General Nurses (RGN) and Mental Health Nurses (RMN)",
      "Healthcare Assistants and Support Workers",
      "Hourly to 24-hour service availability",
      "Ad-hoc, block booking, and long-term placements",
      "Rapid response — call today, care tomorrow",
      "All staff DBS checked and reference verified",
      "Supply to NHS Trusts, private hospitals, care homes, and community",
    ],
    extra:
      "We hold a strong pool of pre-vetted staff who are ready for immediate deployment, ensuring you are never left short-staffed.",
  },
  "dementia-care": {
    title: "Dementia Care",
    subtitle: "Specialist support for individuals living with dementia.",
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&auto=format&fit=crop",
    intro:
      "Living with dementia requires a specialised approach that combines clinical expertise with deep compassion. Our dementia-trained carers are experienced in supporting individuals and their families through every stage of the condition.",
    points: [
      "Tailored care plans for each individual's stage of dementia",
      "Familiar routine and environment maintenance",
      "Communication techniques adapted to cognitive abilities",
      "Engagement activities to promote wellbeing",
      "Family and carer support and guidance",
      "Safe, supervised medication management",
      "Seamless coordination with NHS and social care teams",
    ],
    extra:
      "Our dementia care team understands that each person's experience is unique. We adapt our approach continuously as needs evolve.",
  },
  "palliative-care": {
    title: "Palliative Care",
    subtitle: "Compassionate care that prioritises dignity and comfort.",
    img: "https://plus.unsplash.com/premium_photo-1681995500987-33387f15a544?w=800&auto=format&fit=crop",
    intro:
      "Our palliative care service is built on the belief that every person deserves to spend their final chapter in dignity, comfort, and peace — surrounded by those they love. We work sensitively alongside families, GPs, and specialist teams.",
    points: [
      "Trained palliative and end-of-life care specialists",
      "Comfort-focused personal care and symptom management support",
      "Emotional support for patients and family members",
      "Coordination with hospice and specialist palliative teams",
      "Flexible hours to match patient needs — day, night, and 24-hour care",
      "Respectful, culturally sensitive approach",
    ],
  },
  "personal-and-complex-care": {
    title: "Personal & Complex Care",
    subtitle: "Tailored personal care for complex needs, delivered at home.",
    img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=800&auto=format&fit=crop",
    intro:
      "We provide personalised care for individuals with complex health conditions, physical disabilities, and high-dependency needs. Our trained staff work to maximum care standards while preserving each client's independence and dignity.",
    points: [
      "Assistance with washing, dressing, and grooming",
      "Continence management and toileting support",
      "Medication administration and health monitoring",
      "Manual handling using specialist equipment",
      "Complex wound care and catheter support",
      "Nutritional assistance and meal preparation",
      "Promoting independence within individual abilities",
    ],
  },
  "live-in-care": {
    title: "Live-in Care & Reablement",
    subtitle: "Round-the-clock in-home support and companionship.",
    img: "https://plus.unsplash.com/premium_photo-1663091436968-c2c8b24780dd?w=800&auto=format&fit=crop",
    intro:
      "Our live-in care service enables individuals to remain in the comfort and familiarity of their own home while receiving continuous professional support. A dedicated carer lives with the client, providing assistance and companionship whenever needed.",
    points: [
      "24-hour in-home care and supervision",
      "Dedicated live-in carer matched to individual needs",
      "Reablement support to regain independence after illness or hospitalisation",
      "Companionship and social engagement",
      "Household support including cooking and light cleaning",
      "Coordination with community nurses and healthcare teams",
      "Seamless transition from hospital to home",
    ],
    extra:
      "Live-in care is a cost-effective alternative to residential care that allows clients to maintain their routines, pets, and independence.",
  },
  "overnight-respite-emergency": {
    title: "Overnight, Respite & Emergency Care",
    subtitle: "Night-time cover and emergency support when you need it most.",
    img: "https://plus.unsplash.com/premium_photo-1681995466835-df504dba5269?w=800&auto=format&fit=crop",
    intro:
      "Life doesn't follow business hours — and neither do we. Our overnight, respite, and emergency care services ensure that both clients and their primary carers receive the support they need, at any hour of the day or night.",
    points: [
      "Overnight waking or sleeping care",
      "Emergency placements at short notice",
      "Respite care to give family carers a break",
      "Weekend and bank holiday cover",
      "Hospital discharge support at any time",
      "Available 24 hours a day, 7 days a week",
      "Immediate response for crisis situations",
    ],
    extra:
      "Our 24/7 on-call team can mobilise staff rapidly in emergency situations — because when care is needed urgently, response time matters.",
  },
};

export default function ServiceDetailPage({ slug }: { slug: string }) {
  const service = serviceData[slug];

  if (!service) {
    return (
      <main className="pt-28 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Service Not Found
          </h1>
          <Link
            href="/services"
            className="text-[hsl(182,65%,35%)] hover:underline flex items-center gap-2 justify-center"
          >
            <ArrowLeft size={16} /> Back to Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28">
      {/* Header */}
      <section className="relative py-24">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${service.img}')` }}
        />
        <div className="absolute inset-0 bg-[hsl(215,35%,12%)]/80" />
        <div className="relative max-w-7xl mx-auto px-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-[hsl(182,65%,55%)] text-sm mb-6 hover:underline"
          >
            <ArrowLeft size={14} /> All Services
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              {service.title}
            </h1>
            <p className="text-gray-300 text-xl max-w-xl">{service.subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-600 leading-relaxed text-lg mb-10">
              {service.intro}
            </p>

            <div className="bg-[hsl(210,20%,98%)] border border-gray-100 rounded-2xl p-8 mb-8">
              <h2 className="text-xl font-bold text-[hsl(215,35%,14%)] mb-5">
                What We Provide
              </h2>
              <div className="space-y-3">
                {service.points.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle
                      size={18}
                      className="text-[hsl(182,65%,35%)] shrink-0 mt-0.5"
                    />
                    <p className="text-gray-700">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {service.extra && (
              <p className="text-gray-600 leading-relaxed italic border-l-4 border-[hsl(182,65%,35%)] pl-4">
                {service.extra}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[hsl(182,65%,35%)]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Interested in this service?
          </h3>
          <p className="text-white/80 mb-8">
            Get in touch today to discuss how we can support you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:+442034173536"
              className="inline-flex items-center gap-2 bg-white text-[hsl(182,65%,35%)] font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition-all"
              data-testid="link-call-service-cta"
            >
              <Phone size={18} /> +44 203 417 3536
            </a>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-all"
            >
              Send a Message
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
