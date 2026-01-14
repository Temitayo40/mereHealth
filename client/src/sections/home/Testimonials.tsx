import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Thompson",
    role: "Daughter of Service User",
    message:
      "Hertsmere Valley Care Services has been a tremendous support to my mother. Their carers are patient, kind, and always go above and beyond. Truly grateful!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Michael Green",
    role: "Family Member",
    message:
      "Professional, compassionate, and consistent. The team made sure my father felt safe and cared for every day. Highly recommended.",
    image: "https://randomuser.me/api/portraits/men/36.jpg",
  },
  {
    name: "Emily Jones",
    role: "Service User",
    message:
      "Their caregivers treat me with respect and dignity. I feel supported, understood, and valued. I couldn't ask for a better care team.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-semibold text-gray-900">
            What Our <span className="text-indigo-600">Clients Say</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Real experiences from families and individuals who trust us with
            their care.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="p-8 bg-gray-50 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4 text-indigo-600">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              {/* Message */}
              <p className="text-gray-700 leading-relaxed mb-6">
                “{item.message}”
              </p>

              {/* Person */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover shadow"
                />
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-600">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
