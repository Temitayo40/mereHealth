import React from "react";
import { Link } from "react-router-dom";

const Covid19 = () => {
  return (
    <main className="bg-white">
      {/* ================= COVID STATEMENT ================= */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Hertsmere Valley Care Services COVID-19 Statement
            </h2>

            <p className="text-gray-600 leading-7">
              Hertsmere Valley Care Services is fully aware of the recent
              lockdown measures which have been eased. People in England, Wales
              & Scotland will see restrictions start to lift. The success of the
              vaccination program is a key factor. We are regularly monitoring
              developments, reviewing our protocols, and preparing appropriate
              responses as the situation evolves.
            </p>

            <p className="text-gray-600 leading-7">
              We are committed to protecting the health and wellbeing of all our
              customers and employees. All staff are fully briefed, vaccinated,
              and kept up to date with ongoing guidance.
            </p>

            <p className="text-gray-600 leading-7">
              We continue to work closely with Health Authorities, Local
              Authorities, and Care Regulators to maintain service delivery and
              review our Business Continuity Plans where necessary.
            </p>
          </div>
        </div>
      </section>

      {/* ================= PREVENTION ADVICE ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Advice for Prevention
            </h2>

            <p className="font-medium text-gray-700">
              You can help prevent the spread of respiratory outbreaks by:
            </p>

            <ul className="list-disc pl-6 space-y-3 text-gray-600 leading-7">
              <li>
                Washing your hands often with soap and water for at least 20
                seconds
              </li>
              <li>Washing your hands when you arrive home or at work</li>
              <li>Using hand sanitiser if soap and water are unavailable</li>
              <li>
                Covering coughs or sneezes with a tissue or your elbow, then
                washing your hands
              </li>
              <li>Avoiding close contact with people showing symptoms</li>
              <li>Avoiding touching your eyes, nose, and mouth</li>
              <li>Cleaning and disinfecting frequently touched surfaces</li>
              <li>Staying home if unwell and contacting the 111 helpline</li>
              <li>Following NHS self-isolation advice if required</li>
              <li>
                Reporting confirmed staff cases to health authorities and
                tracing recent contacts
              </li>
            </ul>

            <div className="pt-6 space-y-2">
              <h3 className="text-xl font-semibold text-gray-900">
                Useful Links
              </h3>

              <p className="text-gray-600">
                Visit{" "}
                <Link
                  to=""
                  className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
                >
                  The Department of Health and Social Care
                </Link>{" "}
                for the latest updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OFFICIAL SOURCES ================= */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Other Official Sources
            </h2>

            <div className="space-y-3 text-gray-600">
              <p>
                Government Action Plan –{" "}
                <Link
                  to=""
                  className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
                >
                  gov.uk
                </Link>
              </p>

              <p>
                World Health Organisation –{" "}
                <Link
                  to=""
                  className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
                >
                  Advice for the public
                </Link>
              </p>

              <Link
                to=""
                className="block text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                FAQ on coronavirus (COVID-19)
              </Link>
            </div>

            <div className="pt-6">
              <p className="font-medium text-gray-700 mb-3">
                Public health resources:
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to=""
                  className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
                >
                  Public Health England
                </Link>
                <Link
                  to=""
                  className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
                >
                  Public Health Wales
                </Link>
                <Link
                  to=""
                  className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
                >
                  Health Protection Scotland
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Covid19;
