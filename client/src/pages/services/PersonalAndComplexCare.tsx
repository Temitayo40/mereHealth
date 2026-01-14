const PersonalAndComplexCare = () => {
  return (
    <main className="bg-white">
      {/* PERSONAL CARE */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Text */}
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900">
                Personal <span className="text-indigo-600">Care</span>
              </h2>

              <p className="mt-6 text-gray-600 leading-relaxed">
                We provide excellent and experienced Healthcare Assistants,
                Nurses, and Support Workers with specific skills to support
                individuals with complex and continuing care needs. Our services
                are tailored to meet each individual’s care requirements.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-gray-900">
                Benefits of Personal Care
              </h3>

              <p className="mt-4 text-gray-600 leading-relaxed">
                Personal care support with dressing, bathing, meal assistance,
                and medication can have a significant positive impact on quality
                of life.
              </p>

              <p className="mt-4 text-gray-600 leading-relaxed">
                At Hertsmere Valley Care Services, we understand the sensitive
                nature of personal care. We take time to build trust and rapport
                with our clients, ensuring care is delivered with dignity,
                respect, and discretion.
              </p>

              <p className="mt-4 text-gray-600 leading-relaxed">
                All our services are fully tailored to individual needs, and all
                staff are trained to provide care that is compassionate,
                respectful, and person-centred.
              </p>
            </div>

            {/* Image */}
            <div className="md:w-1/2 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://plus.unsplash.com/premium_photo-1661290209137-69ab8ee799b0?q=80&w=1170&auto=format&fit=crop"
                alt="Personal care support at home"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* COMPLEX CARE */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            {/* Text */}
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900">
                Complex <span className="text-indigo-600">Care</span>
              </h2>

              <p className="mt-6 text-gray-600 leading-relaxed">
                Our complex care services provide highly skilled and experienced
                Healthcare Assistants, Nurses, and Support Workers to
                individuals with advanced, ongoing, or continuing care needs.
              </p>

              <p className="mt-4 text-gray-600 leading-relaxed">
                We work closely with families, healthcare professionals, and
                multidisciplinary teams to ensure care is tailored to meet
                specific medical, physical, and emotional requirements.
              </p>

              <p className="mt-4 text-gray-600 leading-relaxed">
                Our approach ensures safety, comfort, and continuity of care
                while supporting individuals to live as independently as
                possible within their own home.
              </p>
            </div>

            {/* Image */}
            <div className="md:w-1/2 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://plus.unsplash.com/premium_photo-1661628814152-6071ed0173d3?q=80&w=1170&auto=format&fit=crop"
                alt="Complex healthcare support"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PersonalAndComplexCare;
