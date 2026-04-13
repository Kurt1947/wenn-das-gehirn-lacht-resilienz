import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { EnsureSession } from "@/lib/auth/EnsureSession";

import PageTransition from "@/components/PageTransition";
import Home from "./pages/Home";

const Imagination = lazy(() => import("./pages/Imagination"));
const Welcome = lazy(() => import("./pages/Welcome"));
const Process = lazy(() => import("./pages/Process"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Info = lazy(() => import("./pages/Info"));
const Install = lazy(() => import("./pages/Install"));
const Onboarding = lazy(() => import("./pages/Onboarding"));

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div className="min-h-[100dvh] bg-[hsl(155,35%,15%)]" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/imagination" element={<PageTransition><Imagination /></PageTransition>} />
          <Route path="/intro" element={<Navigate to="/welcome" replace />} />
          <Route path="/welcome" element={<PageTransition><Welcome /></PageTransition>} />
          <Route path="/onboarding" element={<PageTransition><Onboarding /></PageTransition>} />
          <Route path="/process" element={<PageTransition><Process /></PageTransition>} />
          <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
          <Route path="/info" element={<PageTransition><Info /></PageTransition>} />
          <Route path="/install" element={<PageTransition><Install /></PageTransition>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <EnsureSession>
          <BrowserRouter>
            <AnimatedRoutes />
          </BrowserRouter>
        </EnsureSession>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
