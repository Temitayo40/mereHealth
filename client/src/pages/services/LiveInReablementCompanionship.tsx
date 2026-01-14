const LiveInReablementCompanionship = () => {
  return (
    <main className="bg-white">
      {/* LIVE-IN CARE */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 md:grid-cols-2 items-center">
          {/* Text */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900">
              Live-in <span className="text-indigo-600">Care</span>
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Live-in care is an alternative to residential or nursing home
              admission, offering continuous day and night support while
              maintaining independence in the comfort of your own home.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Our affordable live-in care service provides one-to-one support
              from a highly vetted and professional care team who live with you
              in your home, delivering a truly personalised care experience.
            </p>
          </div>

          {/* Image */}
          <div className="rounded-3xl overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309"
              alt="Live-in care support at home"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SOCIAL COMPANIONSHIP & ESCORT */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Social <span className="text-indigo-600">Companionship</span> &
            Escort Services
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Our social companionship and escort services are designed for
            individuals who value having someone by their side at home or when
            out in the community.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Whether it’s help with household chores, cooking together, sitting
            and reading, or escorting you to social outings, shopping, holidays,
            hospitals, or GP appointments — our carers provide friendly,
            reassuring support every step of the way.
          </p>

          {/* Image */}
          <div className="mt-10 rounded-2xl overflow-hidden shadow-sm max-w-3xl mx-auto">
            <img
              src="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb"
              alt="Social companionship and escort care"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ENHANCED REABLEMENT */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 md:grid-cols-2 items-center">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1576765607924-3f7b8410a787"
              alt="Reablement and recovery support"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Enhanced <span className="text-indigo-600">Reablement</span>{" "}
              Service
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Our Enhanced Reablement service provides planned, short-term,
              intensive support for individuals returning home after a hospital
              stay.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              The focus is on restoring confidence and independence by helping
              individuals regain daily living skills, encouraging them to do as
              much as possible for themselves.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              We work closely with discharge teams, occupational therapists, and
              other healthcare professionals to ensure a smooth recovery and
              optimal outcomes.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LiveInReablementCompanionship;
