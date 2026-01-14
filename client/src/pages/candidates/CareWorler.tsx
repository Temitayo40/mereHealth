const CareWorler = () => {
  return (
    <main className="bg-gray-50">
      {/* ================= TITLE ================= */}
      <section className="py-24 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <span className="inline-block text-sm font-semibold text-indigo-600 uppercase tracking-wide">
            Job Opportunity
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            CARE WORKER - FLEXIBLE HOURS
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
            The role of a Care Worker at Hertsmere Valley Care Services is
            varied and largely depends on the customer you’ll be working with.
            Everything we do is designed to help our customers live happy,
            independent lives. We are looking for dedicated & caring people who
            wish to work in social care providing care & support services to
            Adults, the Elderly, and People with Disabilities living in their
            own homes.
          </p>

          {/* Benefits */}
          <div className="bg-white rounded-xl shadow-sm p-8 space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Duties Include:
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-disc pl-5 text-gray-700">
              <li>Washing and Dressing.</li>
              <li>Feeding.</li>
              <li>Toileting.</li>
              <li>Bed Making.</li>
              <li>Generally assisting with patients overall comfort.</li>
              <li>Providing personal care duties.</li>
              <li>Administering medication.</li>
              <li>Manual handling, using equipment where required.</li>
              <li>
                Promoting customer health and wellbeing, enabling them to kive
                their life to the full.
              </li>
              <li>
                Flexibly work a range of shift patterns including alternate
                weekends.
              </li>
              <li>A large part of their daily lives.</li>
            </ul>
          </div>

          <p className="text-gray-700 leading-8 text-lg">
            We currently have posts for Full-time, Part-time, Evening & Weekend
            Care Staff and looking for care workers who can work within the
            hours that our clients need your help which is generally:
          </p>

          {/* Requirements */}
          <div className="bg-white rounded-xl shadow-sm p-8 space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Work Patterns Available:
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Morning visits from 7am - 10am</li>
              <li>Lunch visits 12 noon - 2pm</li>
              <li>Teatime visits 4pm - 6pm</li>
              <li>Put to bed 7pm - 10pm</li>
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

export default CareWorler;
