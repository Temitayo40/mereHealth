import { Link } from "react-router-dom";

const services = [
  {
    title: "Daily Visits",
    description:
      "We offer support with all aspects of daily living, from occasional hourly visits to full 24-hour care. Our vetted healthcare assistants and nurses provide day and night care on a rota basis, ensuring all individual needs are met.",
    path: "/services/personal-care",
  },
  {
    title: "Personal Care",
    description:
      "Our personal care service is tailored to individual needs and includes assistance with daily routines such as bathing, dressing, continence care, medication prompts, and meal preparation.",
    path: "/services/personal-care",
  },
  {
    title: "Live-in Care",
    description:
      "Live-in care is an alternative to residential or nursing home admission, allowing individuals to maintain independence in the comfort of their own home with continuous day and night support from our professional care team.",
    path: "/services/live-in-care",
  },
  {
    title: "Palliative Care",
    description:
      "We provide specialised palliative care services at all stages of illness, supporting individuals and families from diagnosis through treatment, end-of-life care, and bereavement, with a focus on quality of life.",
    path: "/services/palliative-care",
  },
  {
    title: "Social Companionship & Escort",
    description:
      "Our companionship and escort services support individuals at home or outside, including help with household tasks, social activities, shopping, holidays, and medical appointments.",
    path: "/services/social-and-excort",
  },
  {
    title: "Staffing Solutions",
    description:
      "We supply highly skilled healthcare assistants and nurses to care homes, hospitals, hospices, and supported living environments, offering immediate 24-hour response for short- or long-term staffing needs.",
    path: "/services/staffing-solution",
  },
  {
    title: "Complex Care",
    description:
      "Our complex care services provide experienced healthcare professionals with specialist skills to support individuals with ongoing or advanced care needs.",
    path: "/services/complex-care",
  },
  {
    title: "Enhanced Reablement Service",
    description:
      "This short-term, intensive support service helps individuals regain confidence and independence after hospital discharge, working closely with medical professionals to ensure optimal recovery.",
    path: "/services/enhanced-companionship",
  },
  {
    title: "Night Care",
    description:
      "We offer both Sleeping Night and Waking Night care services, providing appropriate overnight support depending on the level of attention and care required.",
    path: "/services/overnight-care",
  },
];

const ServiceIndex = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Intro */}
        <div className="mb-14 max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900">
            Our <span className="text-indigo-600">Services</span>
          </h1>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Our home care services are flexible and designed to meet a wide
            variety of individual needs. As care requirements change, our
            adaptable care options can be combined to provide the appropriate
            level of support.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {service.title}
              </h3>

              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <Link
                to={service.path}
                className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline"
              >
                Learn more →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceIndex;
