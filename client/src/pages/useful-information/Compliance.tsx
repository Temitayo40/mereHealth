import React from "react";

export default function Compliance() {
  return (
    <main className="bg-white">
      {/* ================= HEADER ================= */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <h1 className="text-4xl font-bold text-gray-900">
            Accessibility Statement
          </h1>

          <p className="text-gray-600 leading-7">
            Accessibility statement for{" "}
            <span className="font-medium">www.hertsmerevalleycare.co.uk</span>
          </p>

          <p className="text-gray-600 leading-7">
            This accessibility statement applies to
            www.hertsmerevalleycare.co.uk. This website is run by Hertsmere
            Valley Care Services Limited. We want as many people as possible to
            be able to use this website.
          </p>
        </div>
      </section>

      {/* ================= WHAT YOU SHOULD BE ABLE TO DO ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 space-y-8">
          <h2 className="text-2xl font-semibold text-indigo-600">
            What you should be able to do
          </h2>

          <ul className="divide-y divide-dotted divide-gray-500">
            {[
              "Change colours, contrast levels and fonts",
              "Zoom in up to 300% without the text spilling off the screen",
              "Navigate most of the website using just a keyboard",
              "Navigate most of the website using speech recognition software",
              "Listen to most of the website using a screen reader (including JAWS, NVDA and VoiceOver)",
              "Understand the website text as it has been written as simply as possible",
            ].map((item, index) => (
              <li
                key={index}
                className="py-4 pl-6 list-disc text-gray-600 leading-7"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="text-gray-600 leading-7">
            AbilityNet has advice on making your device easier to use if you
            have a disability.
          </p>
        </div>
      </section>

      {/* ================= HOW ACCESSIBLE ================= */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 space-y-8">
          <h2 className="text-2xl font-semibold text-indigo-600">
            How accessible this website is
          </h2>

          <p className="text-gray-600">
            We know some parts of this website are not fully accessible:
          </p>

          <ul className="divide-y divide-dotted divide-gray-500">
            {[
              "The text will not reflow in a single column when you change the size of the browser window",
              "You cannot modify the line height or spacing of text",
              "Most older PDF documents are not fully accessible to screen reader software",
              "Some online forms are difficult to navigate using just a keyboard",
              "You cannot skip to the main content when using a screen reader",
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

      {/* ================= FEEDBACK ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-semibold text-indigo-600">
            Feedback and contact information
          </h2>

          <p className="text-gray-600 leading-7">
            If you need information on this website in a different format such
            as accessible PDF, large print, easy read, audio recording or
            braille:
          </p>

          <div className="space-y-2 text-gray-700">
            <p>
              <span className="font-medium">Email:</span>{" "}
              <a
                href="mailto:admin@hertsmerevalleycare.co.uk"
                className="text-indigo-600 underline underline-offset-4"
              >
                admin@hertsmerevalleycare.co.uk
              </a>
            </p>

            <p>
              <span className="font-medium">Call:</span>{" "}
              <a
                href="tel:02034173536"
                className="text-indigo-600 underline underline-offset-4"
              >
                020 3417 3536
              </a>
            </p>
          </div>

          <p className="text-gray-600">
            We’ll consider your request and get back to you in a few days.
          </p>
        </div>
      </section>

      {/* ================= SUB SECTIONS ================= */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 space-y-12">
          {[
            {
              title: "Reporting accessibility problems",
              text: "If you find any problems not listed on this page or think we’re not meeting accessibility requirements, contact admin@hertsmerevalleycare.co.uk.",
            },
            {
              title: "Enforcement procedure",
              text: "The Equality and Human Rights Commission (EHRC) enforces the accessibility regulations. If you’re not happy with our response, contact the Equality Advisory and Support Service (EASS).",
            },
            {
              title: "Contacting us by phone or visiting in person",
              text: "We provide a text relay service, audio induction loops, and can arrange a British Sign Language (BSL) interpreter if requested in advance.",
            },
            {
              title: "Technical information",
              text: "We are committed to making our website accessible in accordance with the Public Sector Bodies Accessibility Regulations 2018.",
            },
            {
              title: "Compliance status",
              text: "This website is partially compliant with WCAG 2.1 AA due to accessibility issues within scope of the regulations.",
            },
          ].map((section, index) => (
            <div key={index} className="space-y-3">
              <h3 className="text-xl font-semibold text-gray-900">
                {section.title}
              </h3>
              <p className="text-gray-600 leading-7">{section.text}</p>
            </div>
          ))}

          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-gray-900">
              Preparation of this accessibility statement
            </h3>
            <p className="text-gray-600">
              Prepared on 12th April, 2022. Last reviewed on 19th April, 2022.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
