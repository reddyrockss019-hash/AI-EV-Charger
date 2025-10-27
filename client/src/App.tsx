import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import BottomNavigation from "@/components/BottomNavigation";
import HomePage from "@/pages/home";
import StationsPage from "@/pages/stations";
import StationDetailPage from "@/pages/station-detail";
import TripPage from "@/pages/trip";
import WalletPage from "@/pages/wallet";
import ProfilePage from "@/pages/profile";
import OnboardingPage from "@/pages/onboarding";
import AuthPage from "@/pages/auth";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/auth" component={AuthPage} />
      <Route path="/onboarding" component={OnboardingPage} />
      <Route path="/" component={HomePage} />
      <Route path="/stations" component={StationsPage} />
      <Route path="/stations/:id" component={StationDetailPage} />
      <Route path="/trip" component={TripPage} />
      <Route path="/wallet" component={WalletPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Router />
          <BottomNavigation />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
