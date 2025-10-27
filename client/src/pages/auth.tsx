import AuthForm from "@/components/AuthForm";
import { useLocation } from "wouter";

export default function AuthPage() {
  const [, setLocation] = useLocation();

  return (
    <AuthForm
      onComplete={() => {
        console.log("Auth completed");
        setLocation("/onboarding");
      }}
    />
  );
}
