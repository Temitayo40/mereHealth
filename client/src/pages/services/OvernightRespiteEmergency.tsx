const OvernightRespiteEmergency = () => {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-indigo-50 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          24-Hour Support You Can <span className="text-indigo-600">Trust</span>
        </h1>
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
          Our comprehensive overnight, respite, and emergency care services
          ensure your loved ones are supported whenever needed.
        </p>
      </section>

      {/* OVERNIGHT CARE */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 md:grid-cols-2 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Overnight <span className="text-indigo-600">Care</span>
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Our night care visits involve two options: Sleeping Night and
              Waking Night.
            </p>

            <h3 className="mt-6 text-xl font-semibold text-gray-900">
              Sleeping Night
            </h3>
            <p className="mt-2 text-gray-600 leading-relaxed">
              This service is designed for individuals who require limited
              support throughout the night. It promotes confidence and
              independence for those who do not require complex or ongoing care.
            </p>

            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              Waking Night
            </h3>
            <p className="mt-2 text-gray-600 leading-relaxed">
              For customers requiring more attention at night, our Waking Night
              service provides continuous care and reassurance throughout the
              night.
            </p>
          </div>

          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-sm">
            <img
              src="https://plus.unsplash.com/premium_photo-1661431346203-b4ca07c13c0f?q=80&w=1170&auto=format&fit=crop"
              alt="Overnight care"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* RESPITE CARE */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            <span className="text-indigo-600">Respite Care</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Respite care is a temporary arrangement provided by trained carers
            for various care types including assisted living, dementia care, and
            nursing care. It’s also available for elderly or recovering
            individuals after surgery or illness.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            We tailor packages to your needs, whether for a few hours, a
            weekend, or live-in support. Our highly trained carers ensure
            quality care while you get a well-deserved break.
          </p>

          <div className="mt-10 rounded-2xl overflow-hidden shadow-sm max-w-3xl mx-auto">
            <img
              src="https://plus.unsplash.com/premium_photo-1661521383220-12123d80326e?w=400&auto=format&fit=crop"
              alt="Respite care"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* EMERGENCY HOME CARE */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 md:grid-cols-2 items-center">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-sm">
            <img
              src="https://plus.unsplash.com/premium_photo-1661292061051-bebefeb4d453?q=80&w=1170&auto=format&fit=crop"
              alt="Emergency home care"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Emergency <span className="text-indigo-600">Home Care</span>
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Circumstances can change suddenly, requiring home care at short
              notice. We’re available 24/7, ready to provide support whenever
              you need it.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Services include live-in home care, visiting care for as little as
              45 minutes, urgent palliative care, and more. Our experienced and
              trusted carers are here to deliver tailored care centred around
              your needs.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OvernightRespiteEmergency;
