import { Brain, HeartHandshake, Home, Moon, Zap } from "lucide-react";

const services = [
  {
    icon: HeartHandshake,
    title: "Personal Care",
    desc: "Compassionate assistance with bathing, dressing, grooming, and daily well-being.",
  },
  {
    icon: Brain,
    title: "Dementia Care",
    desc: "Specialized support for individuals with dementia, focusing on memory, safety, and daily routines.",
  },
  {
    icon: Zap,
    title: "Emergency Home Care",
    desc: "Rapid response care for urgent situations, ensuring safety and immediate assistance at home.",
  },
  {
    icon: Moon,
    title: "Overnight Care",
    desc: "Professional care throughout the night, offering monitoring, assistance, and peace of mind.",
  },
  // {
  //   icon: Home,
  //   title: "Live-in Care",
  //   desc: "Full-time, continuous care in the comfort of your home, providing companionship and support around the clock.",
  // },
];

export default function ServiceSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-semibold text-gray-900">
            Our <span className="text-indigo-600">Services</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We provide professional and compassionate care tailored to the
            unique needs of each individual.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-7 transition hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-blue-50 text-indigo-600 mb-4">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
