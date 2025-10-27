import VehicleSelectionCard from "@/components/VehicleSelectionCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useLocation } from "wouter";

type Step = "vehicle" | "connecting" | "connected";

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>("vehicle");
  const [, setLocation] = useLocation();

  const handleVehicleSelect = () => {
    setStep("connecting");
    setTimeout(() => {
      setStep("connected");
    }, 2000);
  };

  const handleComplete = () => {
    console.log("Onboarding complete");
    setLocation("/");
  };

  if (step === "connecting") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto flex items-center justify-center animate-pulse">
            <span className="material-icons text-4xl text-primary">bluetooth_searching</span>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Connecting to Your Vehicle</h2>
            <p className="text-muted-foreground">
              Please make sure Bluetooth is enabled and you're near your vehicle
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="outline">1</Badge>
              <span>Scanning for vehicles...</span>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (step === "connected") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-chart-2/10 rounded-full mx-auto flex items-center justify-center">
            <span className="material-icons text-4xl text-chart-2">check_circle</span>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Vehicle Connected!</h2>
            <p className="text-muted-foreground">
              Your Tesla Model 3 is now synced with ChargePath
            </p>
          </div>
          <div className="space-y-3 text-left">
            <div className="flex items-center gap-3">
              <span className="material-icons text-chart-2">check</span>
              <span className="text-sm">Real-time battery monitoring</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-icons text-chart-2">check</span>
              <span className="text-sm">AI-powered range prediction</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-icons text-chart-2">check</span>
              <span className="text-sm">Smart trip planning</span>
            </div>
          </div>
          <Button
            className="w-full"
            onClick={handleComplete}
            data-testid="button-get-started"
          >
            Get Started
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <VehicleSelectionCard onSelect={handleVehicleSelect} />
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setLocation("/")}
          data-testid="button-skip"
        >
          Skip for now
        </Button>
      </div>
    </div>
  );
}
