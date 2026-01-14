export default function WhyChooseUs() {
  return (
    <main className="bg-white">
      {/* ================= HERO / INTRO ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">
            Why Choose{" "}
            <span className="text-indigo-600">Hertsmere Valley Care</span>?
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Call today, Care Tomorrow. We offer reliable, professional care
            services 24 hours a day, 7 days a week.
          </p>

          <p className="mt-4 text-gray-600">
            Our commitment is simple — quality care, delivered by trusted
            professionals, when you need it most.
          </p>
        </div>
      </section>

      {/* ================= IMAGE + TEXT ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-6">
              Discover Why We’re a Trusted Nursing & Care Agency
            </h2>

            <div className="space-y-5 text-gray-700 leading-relaxed">
              <p>
                We are well equipped to meet the needs of care providers and
                individuals at very short notice. Our service is built on
                reliability, responsiveness, and an unwavering commitment to
                quality care.
              </p>

              <p>
                Hertsmere Valley Care Services has grown on the strength of our
                local reputation. From your perspective, we understand that the
                quality of care depends on the quality of the people delivering
                it — and that is where we focus most.
              </p>

              <p>
                Training and staff development are at the heart of our
                organisation. Exceptional teamwork is a core competency for us,
                ensuring consistent, safe, and compassionate care.
              </p>

              <p>
                Our recruitment and selection process follows robust standards
                of excellence and embraces the fundamental principles of good
                care practice.
              </p>

              <p className="font-medium text-gray-900">
                Call us today for an informal chat — we’re always happy to help.
              </p>
            </div>
          </div>

          {/* Image */}
          <div>
            <img
              src="https://plus.unsplash.com/premium_photo-1681995466835-df504dba5269?w=500&auto=format&fit=crop"
              alt="Professional caregiver supporting client"
              className="rounded-3xl shadow-lg w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ================= DIRECTLY EMPLOYED STAFF ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">
            Every Carer Is{" "}
            <span className="text-indigo-600">Directly Employed</span> by Us
          </h2>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              All our healthcare staff are directly employed by Hertsmere Valley
              Care Services. We operate under a strict company policy that does
              not allow outsourcing of care services.
            </p>

            <p>
              This policy is important to us because it allows full control over
              quality standards, training, and staff welfare. It ensures that
              every carer receives the support required to perform their role
              professionally and confidently.
            </p>

            <p>
              As direct employees, we manage our staff’s pay and benefits,
              including holiday pay, pension contributions, overtime, and travel
              expenses.
            </p>

            <p>
              Each staff member is assigned a supervisor, line manager, and
              mentor, ensuring guidance, accountability, and continuous
              development.
            </p>

            <p>
              By supporting our staff properly, we enable them to deliver the
              high standard of care our clients expect. We are available 24/7
              through a dedicated staff helpline should additional support be
              needed.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SYSTEMS & TECHNOLOGY ================= */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-gray-900 mb-10 text-center">
            Robust Systems & Smart Mobile Technology
          </h2>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              Smart procedures and checks are essential for delivering a
              high-quality care service while ensuring the safety and welfare of
              both our clients and staff.
            </p>

            <p>
              We use secure, modern systems to manage care packages, coordinate
              visits, and oversee staff activity in real time.
            </p>

            <ul className="list-disc pl-6 space-y-4">
              <li>
                Secure mobile technology allows carers to clock in and out of
                visits using a barcode-based system, ensuring accurate visit
                monitoring.
              </li>
              <li>
                Real-time tracking enables us to know where carers are at any
                moment, allowing swift action if delays or issues arise.
              </li>
              <li>
                Automated notifications ensure staff arrival at hospitals,
                private homes, and care facilities, maintaining punctuality and
                trust.
              </li>
            </ul>

            <p>
              These systems help us maintain transparency, accountability, and
              consistent service delivery across all care environments.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="py-20 bg-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-semibold">Call Today, Care Tomorrow</h3>
          <p className="mt-4 text-blue-100">
            Get in touch with Hertsmere Valley Care Services for reliable,
            professional care support — available 24/7.
          </p>
        </div>
      </section>
    </main>
  );
}
