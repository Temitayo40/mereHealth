const AboutIndex = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-semibold text-gray-900 mb-6">
              About <span className="text-indigo-600">Us</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Hertsmere Valley (HV) Care Services Limited is a Healthcare Agency
              incorporated to provide range of health and social care staff
              supply to numerous healthcare Organisations all over United
              Kingdom. We are Accredited and Regulated by the Care Quality
              Commission (CQC). We focus on delivering a comprehensive range of
              service, improving quality of life, builds closer relationships
              with agencies working with vulnerable people. We supply Nurses and
              healthcare Assistants/Support workers from hourly to 24 hours
              services to Hospitals, Care Homes, and the Community at a
              cost-effective rate with high emphasis on quality. We have easy
              access to all boroughs in outer and inner London. We are presently
              based in London and currently cover most inner and outer London
              areas.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We strive to create a care environment where clients feel valued,
              respected, and supported — at home and within their community.
            </p>
          </div>

          <div>
            <img
              src="https://plus.unsplash.com/premium_photo-1663091436968-c2c8b24780dd?w=400&auto=format&fit=crop"
              className="rounded-3xl shadow-lg w-full object-cover"
              alt="Caregiver assisting elderly client"
            />
          </div>
        </div>
        <div
          id="mission"
          className="bg-indigo-50 p-10 rounded-3xl shadow-sm border border-indigo-100"
        >
          <h3 className="text-3xl font-semibold text-gray-900 mb-4">
            Our <span className="text-indigo-600">Mission</span>
          </h3>
          <p className="text-gray-700 leading-relaxed text-lg">
            We will diligently work towards enhancing the lives of the citizens
            of our community by providing services that is unique, enhance
            independence and improve the quality of lives. We are committed to
            deliver high quality care and support services to meet the unique
            needs of vulnerable individuals in general and those with
            disabilities in particular. Hertsmere Valley Care Services is
            committed to providing individually tailored care and support
            capable of evolving needs of the services user changes.
            <br />
            We aim to: Working with each client, social workers, relatives,
            carers (as appropriate) and all others associated with his/her care
            towards identifying, implementing and reviewing a personal care plan
            which adequately reflects his/her needs at any one time. Promoting
            independent living, working within the client’s range of abilities
            and competencies. Respond to our all customers inquiries in a timely
            manner Delivering care, in the client’s home in a manner which is
            non-discriminatory, and respectful of their environment and
            traditions Providing a high-quality flexible, responsive and non –
            intrusive service
          </p>
        </div>

        <div id="our-services">
          <h3 className="text-3xl font-semibold text-gray-900 text-center mb-10">
            Our <span className="text-indigo-600">Services</span>
          </h3>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Personal Care",
              "Staffing Solutions",
              "Dementia",
              "Palliative Care Service",
              "Complex Care",
              "Personal Care",
              "Live-in Care",
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-100 text-center hover:shadow-lg hover:-translate-y-1 transition"
              >
                <p className="text-lg font-medium text-gray-900">{service}</p>
              </div>
            ))}
          </div>
        </div>
        <div id="we-supply-to" className="pt-4">
          <h3 className="text-3xl font-semibold text-gray-900 text-center mb-10">
            We <span className="text-indigo-600">Supply To</span>
          </h3>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Local Authorities",
              "NHS Hospitals and Trusts",
              "Private Hospitals",
              "Nursing Homes",
            ].map((group, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition"
              >
                <p className="text-gray-800 font-medium">{group}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="locations" className="pt-4">
          <h3 className="text-3xl font-semibold text-gray-900 text-center mb-6">
            Locations We <span className="text-indigo-600">Cover</span>
          </h3>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            We have easy access to all boroughs in outer and inner London.
            Proximity of our staff to their various place of work is the key to
            our consistent punctuality record that remains unbeaten. Contact Us
            Today for Further Information.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Hertsmere",
              "Watford",
              "Borehamwood",
              "Bushey",
              "Elstree",
              "Potters Bar",
              "St Albans",
              "Barnet",
            ].map((location, idx) => (
              <span
                key={idx}
                className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full text-sm font-medium shadow-sm"
              >
                {location}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIndex;
