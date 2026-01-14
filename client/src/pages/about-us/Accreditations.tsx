import React from "react";

export default function Accreditations() {
  return (
    <main className="bg-white">
      {/* ================= PAGE HEADER ================= */}
      <section className="py-24 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">
            Accreditation & Regulation
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            How Hertsmere Valley Care Services is regulated, inspected, and
            rated.
          </p>
        </div>
      </section>

      {/* ================= REGULATION ================= */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            How Is Hertsmere Valley Care Services Regulated?
          </h2>

          <p className="text-gray-700 leading-relaxed">
            All our services are fully regulated, inspected, and rated.
            Hertsmere Valley Care Services is regulated by the Care Quality
            Commission (CQC), the independent regulator of health and social
            care in England.
          </p>

          <p className="text-gray-700 leading-relaxed">
            We comply fully with the registration, inspection, and auditing
            processes of the Department of Health and Social Care and the Care
            Quality Commission.
          </p>
        </div>
      </section>

      {/* ================= WHAT IS CQC ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            What Is the Care Quality Commission (CQC)?
          </h2>

          <p className="text-gray-700 leading-relaxed">
            The Care Quality Commission (CQC) is an independent regulator of
            health and social care in England. Its role is to ensure that people
            have access to care services that are safe, caring, effective,
            responsive, and well-led.
          </p>

          <p className="text-gray-700 leading-relaxed">
            The CQC monitors, inspects, and rates care services to ensure they
            meet fundamental standards of quality and safety. Where standards
            are not met, the CQC has the authority to take action to protect
            people who use services.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Inspection findings and performance ratings are published, providing
            transparency and accountability for service providers.
          </p>
        </div>
      </section>

      {/* ================= CQC RATING ================= */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            How Is Hertsmere Valley Care Services Rated by the CQC?
          </h2>

          <p className="text-gray-700 leading-relaxed">
            Our services are assessed through regular inspections conducted by
            the Care Quality Commission. These inspections evaluate how well we
            meet essential standards of care, safety, leadership, and service
            delivery.
          </p>

          <p className="text-gray-700 leading-relaxed">
            The outcome of each inspection is a published rating that reflects
            our commitment to maintaining high-quality care and continuous
            improvement.
          </p>
        </div>
      </section>

      {/* ================= KEY QUESTIONS ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-gray-900 mb-10">
            Key Questions Asked by the CQC
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-gray-900">Are they safe?</h3>
              <p className="text-gray-700 mt-2">
                You are protected from abuse and avoidable harm.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Are they effective?
              </h3>
              <p className="text-gray-700 mt-2">
                Your care, treatment, and support achieve good outcomes, help
                you maintain quality of life, and are based on the best
                available evidence.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">Are they caring?</h3>
              <p className="text-gray-700 mt-2">
                Staff involve and treat you with compassion, kindness, dignity,
                and respect.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Are they responsive to people’s needs?
              </h3>
              <p className="text-gray-700 mt-2">
                Services are organised so that they meet your individual needs.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Are they well-led?
              </h3>
              <p className="text-gray-700 mt-2">
                Leadership, management, and governance ensure high-quality care,
                encourage learning and innovation, and promote an open and fair
                culture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= IMAGE ================= */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <img
            src="/images/cqc-rating.png"
            alt="CQC inspection rating"
            className="mx-auto rounded-xl shadow-lg"
          />
          <p className="mt-4 text-sm text-gray-500">
            Example CQC inspection rating screenshot
          </p>
        </div>
      </section>
    </main>
  );
}
