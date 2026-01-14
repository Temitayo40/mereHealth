export default function QualifiedNurse() {
  return (
    <main className="bg-gray-50">
      {/* ================= TITLE ================= */}
      <section className="py-24 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <span className="inline-block text-sm font-semibold text-indigo-600 uppercase tracking-wide">
            Job Opportunity
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Registered General / Mental Nurses (RGN / RMN)
          </h1>
        </div>
      </section>

      {/* ================= JOB META ================= */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-sm p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              ["Job Category", "Nursing"],
              ["Location", "London, United Kingdom"],
              ["Posted", "24/03/2020"],
              ["Expires", "24/07/2020"],
              ["Reference", "Herts20201"],
              ["Job Type", "Temporary / Permanent"],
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
            Hertsmere Valley Care Services are currently looking for experienced
            and dedicated Registered Mental and General Nurses. The ideal
            candidate must have previous UK hospital experience and will work
            alongside nurses, doctors, and other healthcare professionals in a
            busy environment.
          </p>

          <p className="text-gray-700 leading-8 text-lg">
            We are recruiting nurses across all bands for immediate start. We
            offer flexible shifts of up to 5 × 12-hour shifts per week, with
            additional shifts available if required.
          </p>

          {/* Benefits */}
          <div className="bg-white rounded-xl shadow-sm p-8 space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Outstanding Benefits
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-disc pl-5 text-gray-700">
              <li>Pre-booked work and shifts</li>
              <li>Ad-hoc shifts and block bookings</li>
              <li>Weekly payment</li>
              <li>Days, nights & weekend work</li>
              <li>Excellent work-life balance</li>
              <li>24/7 on-call support team</li>
              <li>Various workplaces</li>
              <li>PAYE & Umbrella payroll</li>
              <li>Friendly support team</li>
              <li>Referral bonus</li>
            </ul>
          </div>

          {/* Requirements */}
          <div className="bg-white rounded-xl shadow-sm p-8 space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Requirements
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Right to work in the UK</li>
              <li>Fitness to Work or vaccination proof</li>
              <li>DBS or Update Service check</li>
              <li>Mandatory training (UKCSTF)</li>
              <li>English competency</li>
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
}
