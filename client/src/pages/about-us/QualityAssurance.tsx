export default function QualityAssurance() {
  return (
    <main className="bg-white">
      {/* ================= HEADER ================= */}
      <section className="py-24 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">
            Quality Assurance
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl">
            Our commitment to excellence, safety, and continuous improvement in
            every aspect of care delivery.
          </p>
        </div>
      </section>

      {/* ================= IMAGE + TEXT FLOW ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-12 items-start">
          {/* Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <img
              src="https://plus.unsplash.com/premium_photo-1681995500987-33387f15a544?w=500&auto=format&fit=crop"
              alt="Professional care quality assurance"
              className="rounded-3xl shadow-lg w-full object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 text-gray-700 leading-relaxed">
            <p>
              At Hertsmere Valley Care Services, quality assurance is the
              cornerstone of our service to you, our client. We continually
              review and monitor our comprehensive internal quality assurance
              systems to ensure consistent, safe, and high-quality care.
            </p>

            <p>
              Our care workers are employed for their professional attributes,
              reliability, dedication, honesty, and sensitivity. Each candidate
              undergoes a comprehensive interview process designed to screen for
              these essential qualities.
            </p>

            <p>
              References are thoroughly checked by phone and confirmed in
              writing. All care workers receive full induction training and
              detailed instruction covering every aspect of care delivery and
              related procedures.
            </p>

            <p>
              Our staff are continuously monitored and supervised, with regular
              refresher courses and ongoing training to maintain excellence.
              Equal Opportunities are practiced in all aspects of our business,
              ensuring fairness, inclusivity, and respect.
            </p>
          </div>
        </div>
      </section>

      {/* ================= OUR STAFF ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">
            Our Staff
          </h2>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              Exceptional teamwork is paramount to us and is a core competency
              of Hertsmere Valley Care Services. Our robust recruitment and
              selection policy promotes a standard of excellence and embraces
              the fundamental principles of good care practice.
            </p>

            <p>
              These standards are consistently witnessed and evaluated through
              our daily practice, professional conduct, and staff competencies.
              This ensures that all workers remain compliant with the
              requirements of the Department of Health and Social Care and the
              Care Quality Commission (CQC).
            </p>
          </div>
        </div>
      </section>

      {/* ================= TRAINING ================= */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">
            Training & Development
          </h2>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              Continuous training and professional development form the
              foundation of our service excellence. Our induction training
              programme for domiciliary care services is designed to meet — and
              where possible exceed — the National Minimum Care Standards.
            </p>

            <p>
              These standards are published by the Department of Health and
              Social Care and monitored by the Care Quality Commission (CQC),
              with an outcome-focused and people-oriented approach.
            </p>

            <p>
              Ongoing training, appraisals, supervision, and support are
              provided as required, ensuring our staff remain confident,
              competent, and aligned with best practices in care delivery.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
