import React from "react";

const HumanTrafficking = () => {
  return (
    <main className="bg-white">
      {/* ================= HEADER ================= */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <h1 className="text-4xl font-bold text-gray-900">
            Slavery and Human Trafficking Statement
          </h1>

          <p className="text-gray-600 leading-7">
            This statement outlines Hertsmere Valley Care Services’ commitment
            to preventing modern slavery and human trafficking in all areas of
            our organisation and supply chains.
          </p>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-semibold text-indigo-600">
            Introduction
          </h2>

          <p className="text-gray-600 leading-7">
            Modern slavery covers slavery, servitude, forced and compulsory
            labour and human trafficking. Hertsmere Valley (HV) Care Services is
            fully committed to preventing all kinds of modern slavery in our
            organisational activities and ensuring that our supply chains take
            the necessary actions to prevent it.
          </p>

          <p className="text-gray-600 leading-7">
            We are absolutely committed to the implementation and enforcement of
            effective systems and controls to ensure that modern slavery does
            not take place in any part of our business activities or supply
            chains.
          </p>
        </div>
      </section>

      {/* ================= OUR ORGANISATION ================= */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-semibold text-indigo-600">
            Our Organisation
          </h2>

          <p className="text-gray-600 leading-7">
            Hertsmere Valley (HV) Care Services Limited is a healthcare agency
            incorporated to provide a range of health and social care staff to
            healthcare organisations across the United Kingdom. We are
            accredited and regulated by the Care Quality Commission (CQC).
          </p>

          <p className="text-gray-600 leading-7">
            We work diligently towards enhancing the lives of people in our
            communities by providing services that promote independence and
            improve quality of life, particularly for vulnerable individuals and
            those living with disabilities.
          </p>

          <p className="text-gray-600 leading-7">
            Our staff are employed for their professionalism, reliability,
            dedication, honesty and sensitivity. All staff undergo a
            comprehensive recruitment and screening process to ensure these
            values are upheld.
          </p>
        </div>
      </section>

      {/* ================= OUR STATEMENT ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 space-y-8">
          <h2 className="text-2xl font-semibold text-indigo-600">
            Our Statement
          </h2>

          <p className="text-gray-600 leading-7">
            Hertsmere Valley Care Services provides this statement in line with
            Section 54 of the Modern Slavery Act 2015. We operate a
            zero-tolerance approach towards modern slavery and human
            trafficking.
          </p>

          <p className="text-gray-600 leading-7">
            Any concerns regarding modern slavery or human trafficking are
            escalated through our safeguarding processes, working closely with
            the Care Quality Commission, Local Authority agencies and the NHS.
          </p>

          <p className="text-gray-600 leading-7">
            All members of staff share responsibility for preventing modern
            slavery, with the Human Resources department overseeing overall
            compliance. To support this, we have implemented the following
            policies and procedures:
          </p>

          <ul className="divide-y divide-dotted divide-gray-300">
            {[
              "A dedicated safeguarding lead",
              "Pre-employment checks including right to work, UK address verification and references",
              "Mandatory safeguarding training for all employees regardless of role",
              "A safeguarding policy for adults addressing modern slavery risks and responses",
              "Clear systems that encourage reporting concerns and protect whistleblowers",
            ].map((item, index) => (
              <li
                key={index}
                className="py-4 pl-6 list-disc text-gray-600 leading-7"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= REVIEW OF EFFECTIVENESS ================= */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 space-y-8">
          <h2 className="text-2xl font-semibold text-indigo-600">
            Review of Effectiveness
          </h2>

          <ul className="divide-y divide-dotted divide-gray-300">
            {[
              "Identify, assess and monitor potential risk areas relating to modern slavery and human trafficking",
              "Support staff in understanding and responding to modern slavery concerns",
              "Monitor, review and update our actions annually",
            ].map((item, index) => (
              <li
                key={index}
                className="py-4 pl-6 list-disc text-gray-600 leading-7"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= SIGN OFF ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 space-y-4">
          <p className="text-gray-700 font-medium">
            This statement was approved by the Board of Directors in April 2020.
          </p>

          <div className="pt-4">
            <p className="font-semibold text-gray-900">Loveth Poge</p>
            <p className="text-gray-600">Director / Nominated Individual</p>
            <p className="text-gray-600">April 2020</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HumanTrafficking;
