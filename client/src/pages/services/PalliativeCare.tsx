const PalliativeCare = () => {
  return (
    <main className="bg-white">
      {/* Hero Section with Overlay */}
      <section className="relative h-[70vh] min-h-[500px]">
        {/* Background Image */}
        <img
          src="https://plus.unsplash.com/premium_photo-1661274147223-116687829d26?q=80&w=1173&auto=format&fit=crop"
          alt="Compassionate palliative care support"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto max-w-4xl px-6 text-white">
            <h1 className="text-4xl md:text-5xl font-bold">Palliative Care</h1>

            <p className="mt-6 text-lg leading-relaxed text-gray-100">
              We offer specialised palliative care services at all stages of
              illness, from pre-diagnosis and treatment to end-of-life care and
              bereavement support. Our focus is on comfort, dignity, and
              improving quality of life for individuals and their families.
            </p>

            <p className="mt-4 text-lg leading-relaxed text-gray-100">
              Receiving palliative care at home allows you to remain in familiar
              surroundings, close to loved ones, with one-to-one support from a
              compassionate and experienced carer whenever it is needed.
            </p>
          </div>
        </div>
      </section>

      {/* What is Palliative Care */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-3xl font-semibold text-gray-900">
            What is <span className="text-indigo-600">Palliative Care?</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Palliative care is specialised medical care for people living with a
            serious or terminal illness. The support focuses on relieving
            symptoms, managing pain, and reducing the stress associated with
            illness.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            The goal of palliative care is to improve quality of life for both
            the patient and their family by addressing physical, emotional, and
            psychological needs with compassion and understanding.
          </p>
        </div>
      </section>
    </main>
  );
};

export default PalliativeCare;
