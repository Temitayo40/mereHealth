export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img
            src="https://plus.unsplash.com/premium_photo-1664475559006-b854dc6289a0?w=500&auto=format&fit=crop"
            alt="Caregiver supporting elderly client"
            className="rounded-3xl shadow-lg w-full object-cover"
          />

          <div className="absolute -bottom-6 -left-6 bg-indigo-600 text-white px-6 py-4 rounded-2xl shadow-lg">
            <p className="text-lg font-semibold">Trusted by Families</p>
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-semibold text-gray-900 leading-tight">
            Compassionate Care You Can{" "}
            <span className="text-indigo-600">Depend</span> On
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Hertsmere Valley Care Services Limited is a private company,
            operating independently by providing Human resources management with
            employment law and business development consultancy services in the
            care and support sector. The company is fully certified by the Care
            Quality Commission under the Health and Social Care Act 2008 as a
            service provider regulated activity.Our services provide practical
            support and day-to-day human contact to individuals in vulnerable
            situations, enabling them to stay in the familiar surroundings of
            their own home.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            We provide of Health Care Assistance and Nurses to Residential Care
            Homes, Supported Living establishments, Nursing Homes, Hospices,
            Hospitals and Day Centre, Whether you are in need of short-term
            recovery assistance or long-term care. We also provide care to
            individuals financed by their Local Authorities and individuals who
            are self-funding (private) or those on the Direct Payments Scheme.
          </p>

          {/* <ul className="mt-6 space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-blue-600"></span>
              Fully vetted & professionally trained caregivers
            </li>
            <li className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-blue-600"></span>
              Personalized support plans for every service user
            </li>
            <li className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-blue-600"></span>
              Operating with trust, integrity & compassion
            </li>
          </ul> */}

          <div className="mt-8">
            <a
              href="#services"
              className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-medium hover:bg-indigo-700 transition"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
