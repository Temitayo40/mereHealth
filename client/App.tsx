import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch, Router as WouterRouter } from "wouter";
import { TooltipProvider } from "./src/components/ui/tooltip";
import { Toaster } from "./src/components/ui/sonner";

import Footer from "./src/components/Footer";
import Navbar from "./src/components/Navbar";
import NotFound from "./src/components/not-found";
import AboutPage from "./src/pages/AboutPage";
import AccreditationPage from "./src/pages/AccreditationPage";
import CandidatesPage from "./src/pages/CandidatePage";
import ContactPage from "./src/pages/ContactPage";
import HomePage from "./src/pages/HomePage";
import JobListingPage from "./src/pages/JobListingPage";
import QualityAssurancePage from "./src/pages/QualityAssurancePage";
import ServiceDetailPage from "./src/pages/ServiceDetailPage";
import ServicesPage from "./src/pages/ServicesPage";
import CompliancePage from "./src/pages/useful-info/CompliancePage";
import FaqPage from "./src/pages/useful-info/FAQPage";
import HumanTraffickingPage from "./src/pages/useful-info/HumanTraffickingPage";
import TimeshiftPage from "./src/pages/useful-info/TimesShiftPage";
import TrainingPage from "./src/pages/useful-info/TrainingPage";
import UsefulInfoPage from "./src/pages/useful-info/UsefullInfoPage";
import WhyChooseUsPage from "./src/pages/WhyChooseUsPage";

const queryClient = new QueryClient();

function AppRoutes() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <Switch>
          <Route path="/" component={HomePage} />

          <Route path="/about-us" component={AboutPage} />
          <Route path="/about-us/why-choose-us" component={WhyChooseUsPage} />
          <Route path="/about-us/accreditation" component={AccreditationPage} />
          <Route
            path="/about-us/quality-assurance"
            component={QualityAssurancePage}
          />

          <Route path="/services" component={ServicesPage} />
          <Route path="/services/staffing-solution">
            {() => <ServiceDetailPage slug="staffing-solution" />}
          </Route>
          <Route path="/services/dementia-care">
            {() => <ServiceDetailPage slug="dementia-care" />}
          </Route>
          <Route path="/services/palliative-care">
            {() => <ServiceDetailPage slug="palliative-care" />}
          </Route>
          <Route path="/services/personal-and-complex-care">
            {() => <ServiceDetailPage slug="personal-and-complex-care" />}
          </Route>
          <Route path="/services/live-in-care">
            {() => <ServiceDetailPage slug="live-in-care" />}
          </Route>
          <Route path="/services/overnight-respite-emergency">
            {() => <ServiceDetailPage slug="overnight-respite-emergency" />}
          </Route>

          <Route path="/useful-info" component={UsefulInfoPage} />
          <Route path="/useful-info/compliance" component={CompliancePage} />
          <Route path="/useful-info/faq" component={FaqPage} />
          <Route path="/useful-info/training" component={TrainingPage} />
          <Route
            path="/useful-info/human-trafficking-statement"
            component={HumanTraffickingPage}
          />

          <Route path="/contact-us" component={ContactPage} />

          <Route path="/candidates" component={CandidatesPage} />
          <Route path="/candidates/qualified-nurse">
            {() => <JobListingPage slug="qualified-nurse" />}
          </Route>
          <Route path="/candidates/healthcare-asst">
            {() => <JobListingPage slug="healthcare-asst" />}
          </Route>
          <Route path="/candidates/care-worker">
            {() => <JobListingPage slug="care-worker" />}
          </Route>
          <Route path="/candidates/timeshift" component={TimeshiftPage} />

          <Route component={NotFound} />
        </Switch>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter
          base={(import.meta.env.BASE_URL as string).replace(/\/$/, "")}
        >
          <AppRoutes />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
