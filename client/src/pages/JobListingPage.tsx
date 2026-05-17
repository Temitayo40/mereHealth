import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Download, CheckCircle } from "lucide-react";

type JobData = {
  title: string;
  category: string;
  location: string;
  posted: string;
  expires: string;
  reference: string;
  jobType?: string;
  intro: string[];
  sections: { heading: string; items: string[] }[];
};

const jobs: Record<string, JobData> = {
  "qualified-nurse": {
    title: "Registered General / Mental Nurses (RGN / RMN)",
    category: "Nursing",
    location: "London, United Kingdom",
    posted: "24/03/2020",
    expires: "24/07/2020",
    reference: "Herts20201",
    jobType: "Temporary / Permanent",
    intro: [
      "Hertsmere Valley Care Services are currently looking for experienced and dedicated Registered Mental and General Nurses. The ideal candidate must have previous UK hospital experience and will work alongside nurses, doctors, and other healthcare professionals in a busy environment.",
      "We are recruiting nurses across all bands for immediate start. We offer flexible shifts of up to 5 × 12-hour shifts per week, with additional shifts available if required.",
    ],
    sections: [
      {
        heading: "Outstanding Benefits",
        items: [
          "Pre-booked work and shifts",
          "Ad-hoc shifts and block bookings",
          "Weekly payment",
          "Days, nights & weekend work",
          "Excellent work-life balance",
          "24/7 on-call support team",
          "Various workplaces",
          "PAYE & Umbrella payroll",
          "Friendly support team",
          "Referral bonus",
        ],
      },
      {
        heading: "Requirements",
        items: [
          "Right to work in the UK",
          "Fitness to Work or vaccination proof",
          "DBS or Update Service check",
          "Mandatory training (UKCSTF)",
          "English competency",
        ],
      },
    ],
  },
  "healthcare-asst": {
    title: "Health Care Assistant",
    category: "Health Care Assistant",
    location: "London, United Kingdom",
    posted: "24/03/2020",
    expires: "24/07/2020",
    reference: "Herts20201",
    intro: [
      "Hertsmere Valley Care Services is currently looking for experienced Healthcare Assistants to work in hospitals and Care Homes in the London area. We have full or part-time hours available.",
      "We are recruiting nurses across all bands for immediate start. We offer flexible shifts of up to 5 × 12-hour shifts per week, with additional shifts available if required.",
    ],
    sections: [
      {
        heading: "The Role",
        items: [
          "To carry out and undertake specific and general tasks which will provide good quality of health, welfare and well-being of the service user",
          "To contribute, develop and implement residents' individual care and person-centred plans",
          "To work flexibly to meet people's support needs",
          "To communicate effectively and professionally with all",
          "To work as part of a person-centred team",
          "To work effectively within the policies, procedures, aims, objectives and philosophy of the company",
        ],
      },
      {
        heading: "Requirements",
        items: [
          "A commitment to delivering high quality care",
          "Excellent decision making, communication and organisational skills",
          "Qualities including dedication, focus and compassion",
          "Previous experience as a Care Assistant is desirable but not essential — all training will be provided",
          "A valid DBS check — Hertsmere Valley Care Services can assist the successful candidate to obtain the necessary training documents and apply for a DBS",
        ],
      },
    ],
  },
  "care-worker": {
    title: "Care Worker – Flexible Hours",
    category: "Nursing",
    location: "London, United Kingdom",
    posted: "24/03/2020",
    expires: "24/07/2020",
    reference: "Herts20201",
    jobType: "Temporary / Permanent",
    intro: [
      "The role of a Care Worker at Hertsmere Valley Care Services is varied and largely depends on the customer you'll be working with. Everything we do is designed to help our customers live happy, independent lives.",
      "We are looking for dedicated & caring people who wish to work in social care providing care & support services to Adults, the Elderly, and People with Disabilities living in their own homes.",
    ],
    sections: [
      {
        heading: "Duties Include",
        items: [
          "Washing and Dressing",
          "Feeding",
          "Toileting",
          "Bed Making",
          "Generally assisting with patients' overall comfort",
          "Providing personal care duties",
          "Administering medication",
          "Manual handling, using equipment where required",
          "Promoting customer health and wellbeing, enabling them to live their life to the full",
          "Flexibly work a range of shift patterns including alternate weekends",
        ],
      },
      {
        heading: "Work Patterns Available",
        items: [
          "Morning visits from 7am – 10am",
          "Lunch visits 12 noon – 2pm",
          "Teatime visits 4pm – 6pm",
          "Put to bed 7pm – 10pm",
        ],
      },
    ],
  },
};

export default function JobListingPage({ slug }: { slug: string }) {
  const job = jobs[slug];

  if (!job) {
    return (
      <main className="pt-28 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Job Not Found</h1>
          <Link
            href="/candidates"
            className="text-[hsl(182,65%,35%)] hover:underline flex items-center gap-2 justify-center"
          >
            <ArrowLeft size={16} /> Back to Careers
          </Link>
        </div>
      </main>
    );
  }

  const meta = [
    ["Job Category", job.category],
    ["Location", job.location],
    ["Posted", job.posted],
    ["Expires", job.expires],
    ["Reference", job.reference],
    ...(job.jobType ? [["Job Type", job.jobType] as [string, string]] : []),
  ];

  return (
    <main className="pt-28">
      {/* Header */}
      <section className="bg-white border-b py-20">
        <div className="max-w-7xl mx-auto px-4">
          <Link
            href="/candidates"
            className="inline-flex items-center gap-1 text-[hsl(182,65%,35%)] text-sm mb-6 hover:underline"
          >
            <ArrowLeft size={14} /> All Opportunities
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-sm font-semibold text-[hsl(182,65%,35%)] uppercase tracking-wide mb-3">
              Job Opportunity
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[hsl(215,35%,14%)] leading-tight">
              {job.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Meta table */}
      <section className="py-12 bg-[hsl(210,20%,98%)]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {meta.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between items-center border-b last:border-0 pb-3"
              >
                <span className="text-sm font-semibold text-gray-500">
                  {label}
                </span>
                <span className="text-sm text-[hsl(215,35%,14%)] font-medium">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24 bg-[hsl(210,20%,98%)]">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          {job.intro.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="text-gray-700 leading-relaxed text-lg"
            >
              {para}
            </motion.p>
          ))}

          {job.sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
            >
              <h2 className="text-xl font-bold text-[hsl(182,65%,35%)] mb-5">
                {section.heading}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {section.items.map((item, j) => (
                  <div
                    key={j}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={14}
                      className="text-[hsl(182,65%,35%)] shrink-0 mt-0.5"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          <div className="pt-4">
            <button
              className="inline-flex items-center gap-2 bg-[hsl(215,35%,14%)] hover:bg-[hsl(215,35%,18%)] text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
              data-testid="button-download-application"
            >
              <Download size={16} />
              Download Application Form
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
