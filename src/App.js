import React from "react";
import { Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { DemoProvider } from "./components/DemoContext";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Hotjar from "./components/Hotjar";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import LinkedInBanner from "./pages/LinkedInBanner";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService";

// Lazy so Bootstrap and Firebase only load on the sweepstakes page.
const GSMCSweepstakes = React.lazy(() => import("./pages/GSMCSweepstakes"));

const gsmcPage = (
  <React.Suspense fallback={null}>
    <GSMCSweepstakes />
  </React.Suspense>
);

const App = () => (
  <DemoProvider>
    <ScrollToTop />
    <Analytics />
    <Hotjar />
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/case-studies/:slug"
        element={
          <Layout>
            <CaseStudy />
          </Layout>
        }
      />
      <Route path="/gsmc" element={gsmcPage} />
      <Route path="/gsmc2027" element={gsmcPage} />
      <Route path="/hero" element={<LinkedInBanner />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsOfService />} />
    </Routes>
  </DemoProvider>
);

export default App;
