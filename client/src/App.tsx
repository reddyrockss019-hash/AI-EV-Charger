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
import UniversalWalletPage from "@/pages/universal-wallet";
import DemandInsightsPage from "@/pages/demand-insights";
import DynamicPricingPage from "@/pages/dynamic-pricing";
import VehicleHealthPage from "@/pages/vehicle-health";
import DrivingOptimizationPage from "@/pages/driving-optimization";
import MaintenanceForecastPage from "@/pages/maintenance-forecast";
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
      <Route path="/universal-wallet" component={UniversalWalletPage} />
      <Route path="/demand-insights" component={DemandInsightsPage} />
      <Route path="/dynamic-pricing" component={DynamicPricingPage} />
      <Route path="/vehicle-health" component={VehicleHealthPage} />
      <Route path="/driving-optimization" component={DrivingOptimizationPage} />
      <Route path="/maintenance-forecast" component={MaintenanceForecastPage} />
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
