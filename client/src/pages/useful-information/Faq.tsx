import React from "react";

const Faq = () => {
  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid gap-12 md:grid-cols-2 items-center">
          {/* Text */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-gray-900">Care at Home</h1>

            <p className="text-xl font-semibold text-indigo-600">
              Frequently Asked Questions
            </p>

            <p className="text-gray-600 leading-7">
              Below you’ll find answers to commonly asked questions about our
              care-at-home services, assessments, payments, and policies.
            </p>
          </div>

          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-sm">
            <img
              src="/images/care-at-home.jpg"
              alt="Care at home support"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 space-y-12">
          {/* FAQ ITEM */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">
              1. Is Hertsmere Valley Care Services accredited with the
              appropriate governing bodies?
            </h3>
            <p className="text-gray-600 leading-7">
              Yes. We are registered with the Care Quality Commission (CQC) and
              Care Standards Inspectorate Wales (CSIW). This ensures we supply
              only high-quality agency workers at all times.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">
              2. Will I receive a visit before the service commences?
            </h3>
            <p className="text-gray-600 leading-7">
              Yes. A comprehensive care assessment will be conducted to ensure
              the care package is fully tailored to your needs. The assessment
              lasts approximately one hour and includes care needs and risk
              assessment. This forms the basis of your personalised care plan,
              which is reviewed regularly.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">
              3. What will I need to do before my care service begins?
            </h3>
            <p className="text-gray-600 leading-7">
              You will receive a copy of your care plan to review. You or your
              advocate will be required to sign relevant sections of the care
              plan and our Terms and Conditions to confirm your wish to proceed.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">
              4. When and how do I pay for the services?
            </h3>
            <p className="text-gray-600 leading-7">
              An invoice will be issued approximately 14 days after your care
              service commences. It may be sent to the service user or a
              nominated family member or solicitor; however, payment liability
              remains with the person who signed the Terms and Conditions.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">
              5. How can I provide feedback on the service?
            </h3>
            <p className="text-gray-600 leading-7">
              We welcome all feedback, complaints, and suggestions. Any
              complaint received will be formally recorded and addressed in
              writing, even if resolved immediately.
            </p>
          </div>
        </div>
      </section>

      {/* ================= PAYMENTS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <h2 className="text-2xl font-semibold text-indigo-600">
            Payment Options
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-6 bg-white rounded-xl shadow-sm space-y-3">
              <h3 className="font-semibold text-gray-900">Standing Order</h3>
              <p className="text-gray-600 leading-7">
                For regular weekly care, a standing order may be the easiest
                option. Payments are made automatically on a nominated date. Any
                over or underpayment will be discussed with you directly.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-sm space-y-3">
              <h3 className="font-semibold text-gray-900">BACS Payment</h3>
              <p className="text-gray-600 leading-7">
                You can make a BACS payment using online banking, telephone
                banking, or by visiting your bank once you receive your invoice.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-sm space-y-3">
              <h3 className="font-semibold text-gray-900">
                Credit or Debit Card
              </h3>
              <p className="text-gray-600 leading-7">
                Call our payment line and speak to a friendly advisor with your
                invoice details. Card payments are processed instantly and a
                receipt will be sent by post.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= REFUND POLICY ================= */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-semibold text-indigo-600">
            Refund Policy (for Services)
          </h2>

          <p className="text-gray-600 leading-7">
            Bespoke services are agreed prior to commencement. Service users
            have a 7-day right to cancel after payment where no service has been
            provided. If a deposit has been paid and work has not yet started,
            no refund will be issued.
          </p>

          <p className="text-gray-600 leading-7">
            Once work has been completed according to the agreed schedule, the
            remaining balance becomes due. Refunds are not issued for completed
            work. If Hertsmere Valley Care Services Ltd terms of service are
            contravened, refunds will not be issued.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Faq;
