import React from "react";

const HealthCareAssistant = () => {
  return (
    <main className="bg-gray-50">
      {/* ================= TITLE ================= */}
      <section className="py-24 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <span className="inline-block text-sm font-semibold text-indigo-600 uppercase tracking-wide">
            Job Opportunity
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            HEALTH CARE ASSISTANT
          </h1>
        </div>
      </section>

      {/* ================= JOB META ================= */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-sm p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              ["Job Category", "Health Care Assistant"],
              ["Location", "London, United Kingdom"],
              ["Posted", "24/03/2020"],
              ["Expires", "24/07/2020"],
              ["Reference", "Herts20201"],
              //   ["Job Type", "Temporary / Permanent"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between items-center border-b last:border-none pb-3"
              >
                <span className="text-sm font-semibold text-gray-600">
                  {label}
                </span>
                <span className="text-sm text-gray-800 font-medium">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DESCRIPTION ================= */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <p className="text-gray-700 leading-8 text-lg">
            Hertsmere Valley Care Services is currently looking for experience
            Healthcare Assistants to work in hospitals and Care Homes in the
            London area. We have full or part time hours available.
          </p>

          <p className="text-gray-700 leading-8 text-lg">
            We are recruiting nurses across all bands for immediate start. We
            offer flexible shifts of up to 5 × 12-hour shifts per week, with
            additional shifts available if required.
          </p>

          {/* Benefits */}
          <div className="bg-white rounded-xl shadow-sm p-8 space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              The Role:
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-disc pl-5 text-gray-700">
              <li>
                To carry out and undertake specific and general tasks which will
                provide good quality of health, welfare and well-being of the
                service user
              </li>
              <li>
                To contribute, develop and implement residents individual care
                and person-centred plans.
              </li>
              <li>To work flexibly to meet peoples’ support needs</li>
              <li>To communicate effectively and professionally with all</li>
              <li>To work as part of a person-centred team</li>
              <li>
                To work effectively and professionally within the policies,
                procedures, aims, objectives and philosophy of the company with
                your colleagues
              </li>
            </ul>
          </div>

          {/* Requirements */}
          <div className="bg-white rounded-xl shadow-sm p-8 space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Requirements
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>A commitment to delivering high quality care.</li>
              <li>
                Excellent decision making, communication and organisational
                skills
              </li>
              <li>Qualities including dedication, focus and compassion</li>
              <li>
                Previous experience as a Care Assistant is desirable but not
                essential since all training needs will be provided for you.
              </li>
              <li>
                You are required to have a valid DBS as well as all necessary
                training. Hertsmere Valley Care Services can assist the
                successful candidate to obtain the necessary training documents
                and apply for a DBS.
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="pt-6">
            <button className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md hover:shadow-lg">
              Download Application Form
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HealthCareAssistant;
