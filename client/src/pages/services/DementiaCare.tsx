const DementiaCare = () => {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 md:grid-cols-2 items-center">
          {/* Text */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Dementia <span className="text-indigo-600">Care</span>
            </h1>

            <p className="mt-4 text-lg text-gray-700">
              A friendly and familiar face for your loved ones living with
              dementia.
            </p>

            <p className="mt-6 text-gray-600 leading-relaxed">
              We understand the emotional and practical challenges that dementia
              can bring. Our goal is to provide compassionate, person-centred
              care that promotes dignity, comfort, and independence.
            </p>
          </div>

          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-sm">
            <img
              src="https://plus.unsplash.com/premium_photo-1681967118118-586c2408d0fc?q=80&w=1171&auto=format&fit=crop"
              alt="Caregiver supporting elderly person"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* What is Dementia */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-3xl font-semibold text-gray-900">
            What is <span className="text-indigo-600">Dementia?</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Dementia is an umbrella term used to describe a range of progressive
            neurological disorders that affect the brain. The brain is made up
            of billions of neurones that communicate with one another through
            chemical signals.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Dementia causes damage to these neurones, meaning messages cannot be
            sent efficiently to different parts of the body. Some individuals
            may experience more than one type of dementia, commonly referred to
            as mixed dementia.
          </p>
        </div>
      </section>

      {/* How Can We Help */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-3xl font-semibold text-gray-900">
            How Can <span className="text-indigo-600">We Help?</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Is your loved one living with dementia and in need of compassionate
            support with daily living? Hertsmere Valley Care Services can
            provide high-quality, tailored care within the comfort of your own
            home.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            As a dementia-accredited provider, our managers and carers have
            completed extensive training and assessments to ensure outstanding
            levels of care. Our services are designed to meet a wide range of
            needs, including:
          </p>

          <ul className="mt-6 space-y-3 text-gray-600">
            <li>• Engaging and meaningful interaction</li>
            <li>• Support with healthy eating and hydration</li>
            <li>• Medication administration</li>
            <li>• Stimulating and memory-enhancing activities</li>
            <li>• Emotional reassurance and companionship</li>
          </ul>
        </div>
      </section>
    </main>
  );
};

export default DementiaCare;
