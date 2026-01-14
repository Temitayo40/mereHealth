const StaffingSolution = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          {/* Text Content */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Staffing <span className="text-indigo-600">Solutions</span>
            </h1>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Hertsmere Valley Care Services specialises in supplying Registered
              Nurses (RGN/RMN) and Healthcare Assistants / Support Workers for
              placements in both public and private healthcare organisations. We
              value our clients and staff, placing them at the heart of
              everything we do.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              We deliver every service with care and quality through our high
              standards of practice. Our robust recruitment, training,
              management, and placement policies ensure that only professional
              and well-qualified staff are assigned to every shift.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              We always consider our clients’ preferences when selecting staff,
              such as assigning professionals who are familiar with your
              organisation or experienced in specific patient needs. This
              approach helps maintain continuity of care and ensures client
              satisfaction at all times.
            </p>
          </div>

          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-sm">
            <img
              src="https://plus.unsplash.com/premium_photo-1663076264661-e13a7b18f4e3?w=400&auto=format&fit=crop"
              alt="Healthcare professionals"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaffingSolution;
