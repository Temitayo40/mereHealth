// import { useState } from 'react'

import { Route, Routes } from "react-router-dom";
import Accreditations from "./pages/about-us/Accreditations";
import QualityAssurance from "./pages/about-us/QualityAssurance";
import WhyChooseUs from "./pages/about-us/WhyChooseUs";
import HomePage from "./pages/home/HomePage";
import Navbar from "./sections/Navbar";
// import AboutIndex from "./pages/about-us/AbouIndex";
import AboutLayout from "./pages/about-us/AboutLayout";
import DementiaCare from "./pages/services/DementiaCare";
import LiveInReablementCompanionship from "./pages/services/LiveInReablementCompanionship";
import OvernightRespiteEmergency from "./pages/services/OvernightRespiteEmergency";
import PalliativeCare from "./pages/services/PalliativeCare";
import {
  default as PersonalAndComplexCare,
  default as PersonalCare,
} from "./pages/services/PersonalAndComplexCare";
import ServiceLayout from "./pages/services/ServiceLayout";
import StaffingSolution from "./pages/services/StaffingSolution";
// import Covid19 from "./pages/useful-information/Covid19";
import UsefulLayout from "./pages/useful-information/UsefulLayout";
import FooterSection from "./sections/FooterSection";
import Compliance from "./pages/useful-information/Compliance";
import HumanTrafficking from "./pages/useful-information/HumanTrafficking";
import Faq from "./pages/useful-information/Faq";
import ContactUsPage from "./pages/contact-us/ContactUsPage";
import CandidateLayout from "./pages/candidates/CandidateLayout";
import QualifiedNurse from "./pages/candidates/QualifiedNurse";
import HealthCareAssistant from "./pages/candidates/HealthCareAssistant";
import CareWorler from "./pages/candidates/CareWorler";
import TimeShift from "./pages/candidates/TimeShift";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />}></Route>

        <Route path="/about-us" element={<AboutLayout />}>
          <Route path="why-choose-us" element={<WhyChooseUs />} />
          <Route path="accreditation" element={<Accreditations />} />
          <Route path="quality-assurance" element={<QualityAssurance />} />
        </Route>

        <Route path="/services" element={<ServiceLayout />}>
          <Route path="staffing-solution" element={<StaffingSolution />} />
          <Route path="dementia-care" element={<DementiaCare />} />
          <Route path="palliative-care" element={<PalliativeCare />} />
          <Route
            path="personal-and-complex-care"
            element={<PersonalAndComplexCare />}
          />
          <Route path="personal-care" element={<PersonalCare />} />
          <Route
            path="LiveInReablementCompanionship"
            element={<LiveInReablementCompanionship />}
          />{" "}
          <Route
            path="overnight-respite-emergency"
            element={<OvernightRespiteEmergency />}
          />{" "}
        </Route>

        <Route path="/useful-info" element={<UsefulLayout />}>
          <Route path="compliance" element={<Compliance />} />
          <Route path="audit-report" element={<QualityAssurance />} />
          <Route
            path="human-trafficking-statement"
            element={<HumanTrafficking />}
          />
          <Route path="faq" element={<Faq />} />
          <Route path="news-and-blogs" element={<QualityAssurance />} />
        </Route>

        <Route path="/contact-us" element={<ContactUsPage />}></Route>

        <Route path="/candidates" element={<CandidateLayout />}>
          <Route path="qualified-nurse" element={<QualifiedNurse />} />
          <Route path="healthcare-asst" element={<HealthCareAssistant />} />
          <Route path="care-worker" element={<CareWorler />} />
          <Route path="timeshift" element={<TimeShift />} />
        </Route>
      </Routes>
      <FooterSection />
    </>
  );
}

export default App;
