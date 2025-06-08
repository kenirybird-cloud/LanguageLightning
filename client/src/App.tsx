import { Switch, Route } from "wouter";
import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { OnboardingFlow } from "@/components/onboarding-flow";
import NotFound from "@/pages/not-found";
import CareerExplorer from "@/pages/career-explorer";
import Dashboard from "@/pages/dashboard";
import Admin from "@/pages/admin";
import SimpleAdmin from "@/pages/simple-admin";
import CleanCareer from "@/pages/clean-career";

function Router() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('ecocareer-onboarding-complete');
    if (!hasSeenOnboarding) {
      setShowOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('ecocareer-onboarding-complete', 'true');
    setShowOnboarding(false);
  };

  if (showOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <Switch>
      <Route path="/" component={CleanCareer} />
      <Route path="/full" component={CareerExplorer} />
      <Route path="/stage/:stageId" component={CareerExplorer} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/admin" component={Admin} />
      <Route path="/manage" component={SimpleAdmin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
