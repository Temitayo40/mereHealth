export default function WhyChooseUs() {
  return (
    <>
      <style>{`
          
                * {
                  font-family: 'Poppins', sans-serif;
                }
            `}</style>

      <h2 className="text-4xl text-center mx-auto font-semibold text-gray-900">
        Why <span className="text-indigo-600">Choose Us</span>
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-gray-600">
        We are dedicated to delivering exceptional care with a strong focus on
        trust, compassion, and professionalism. Here's what makes us stand out:
      </p>

      <div className="hidden md:flex items-center gap-6 md:gap-3 lg:gap-6 h-[400px] w-full max-w-5xl mt-10 mx-auto px-4">
        {/* <div className="relative group grow transition-all w-56 h-[400px] duration-500 hover:w-full">
          <img
            className="h-full w-full border border-green-500 object-cover object-center"
            src="https://images.unsplash.com/photo-1543269865-0a740d43b90c?q=80&w=800&h=400&auto=format&fit=crop"
            alt="image"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h1 className="text-3xl">Professional & Reliable Care</h1>
            <p className="text-sm">
              Our caregivers are fully trained, DBS-checked, and committed to
              providing the highest standard of support
            </p>
          </div>
        </div> */}
        <div className="relative group grow transition-all w-56 h-[400px] duration-500 hover:w-full">
          <img
            className="h-full w-full object-cover object-right"
            src="https://plus.unsplash.com/premium_photo-1661290203802-e70e01de3a3c?q=80&w=1170&auto=format&fit=crop"
            alt="image"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h1 className="text-3xl">Compassionate Approach</h1>
            <p className="text-sm">
              We treat every service user with dignity, respect, and kindness,
              offering person-centered care at all times.
            </p>
          </div>
        </div>
        <div className="relative group grow transition-all w-56 h-[400px] duration-500 hover:w-full">
          <img
            className="h-full w-full  object-cover object-center"
            src="https://plus.unsplash.com/premium_photo-1681996653334-9e16a2b598aa?q=80&w=1170&auto=format&fit=crop"
            alt="image"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h1 className="text-3xl">Flexible & Always Available</h1>
            <p className="text-sm">
              We offer adaptable care schedules including daily visits, weekly
              support, overnight care, and more.
            </p>
          </div>
        </div>
        <div className="relative group grow transition-all w-56 h-[400px] duration-500 hover:w-full">
          <img
            className="h-full w-full object-cover object-center"
            src="https://plus.unsplash.com/premium_photo-1681995500987-33387f15a544?w=500&auto=format&fit=crop"
            alt="image"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h1 className="text-3xl">Personalized Support Plans</h1>
            <p className="text-sm">
              Every individual receives a tailored care plan designed to meet
              their unique needs and preferences.
            </p>
          </div>
        </div>
      </div>

      <div className="md:hidden flex flex-col flex-wrap items-stretch gap-6 mt-10 max-w-5xl mx-auto">
        {[
          {
            img: "https://plus.unsplash.com/premium_photo-1661290203802-e70e01de3a3c?q=80&w=1170&auto=format&fit=crop",
            title: "Professional & Reliable Care",
            desc: "Our caregivers are fully trained, DBS-checked, and committed to providing the highest standard of support",
          },
          {
            img: "https://plus.unsplash.com/premium_photo-1681996653334-9e16a2b598aa?q=80&w=1170&auto=format&fit=crop",
            title: "Compassionate Approach",
            desc: "We treat every service user with dignity, respect, and kindness, offering person-centered care at all times.",
          },
          {
            img: "https://plus.unsplash.com/premium_photo-1681995500987-33387f15a544?w=500&auto=format&fit=crop",
            title: "Flexible & Always Available",
            desc: "We offer adaptable care schedules including daily visits, weekly support, overnight care, and more.",
          },
          {
            img: "https://plus.unsplash.com/premium_photo-1681967167615-8e9962bf4c90?q=80&w=2081&auto=format&fit=crop",
            title: "Personalized Support Plans",
            desc: "Every individual receives a tailored care plan designed to meet their unique needs and preferences.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="relative group flex-1 w-full md:w-56 h-64 md:h-[400px] overflow-hidden rounded-lg shadow-lg transition-all duration-500 hover:scale-105"
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h1 className="text-xl md:text-3xl font-semibold">
                {item.title}
              </h1>
              <p className="text-sm md:text-base mt-2">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
