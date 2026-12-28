import { lazy, Suspense } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePageLayout from "./components/HomePageLayout";

// Secondary routes are not needed by the homepage. Keeping them in separate
// chunks avoids parsing form/query/legal-page code during the animated landing
// experience while preserving the homepage's eager first paint.
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./components/TermsOfService"));
const SMSOptIn = lazy(() => import("./components/SMSOptIn"));
const SecurityCommitments = lazy(() => import("./components/SecurityCommitments"));
const Careers = lazy(() => import("./components/Careers"));
const ContactUsRoute = lazy(() => import("./components/ContactUsRoute"));

function RouteFallback() {
  return <div aria-hidden className="min-h-screen bg-[#0a0a0a]" />;
}

/* Shared with src/entry-server.jsx so prerendered pages hydrate against the same tree. */
export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<HomePageLayout />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/sms-opt-in" element={<SMSOptIn />} />
        <Route path="/security" element={<SecurityCommitments />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact-us" element={<ContactUsRoute />} />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
