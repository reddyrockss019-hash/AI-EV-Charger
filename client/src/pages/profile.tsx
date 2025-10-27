import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

interface SettingItem {
  icon: string;
  label: string;
  description?: string;
  action: "navigate" | "toggle";
}

const settingsSections: Array<{ title: string; items: SettingItem[] }> = [
  {
    title: "Vehicle",
    items: [
      { icon: "electric_car", label: "Connected Vehicles", action: "navigate" },
      { icon: "analytics", label: "Driving Analytics", action: "navigate" },
    ],
  },
  {
    title: "Payment",
    items: [
      { icon: "credit_card", label: "Payment Methods", action: "navigate" },
      { icon: "receipt_long", label: "Billing History", action: "navigate" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: "notifications", label: "Notifications", action: "toggle" },
      { icon: "dark_mode", label: "Dark Mode", action: "toggle" },
      { icon: "language", label: "Language", description: "English", action: "navigate" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: "help", label: "Help Center", action: "navigate" },
      { icon: "info", label: "About", action: "navigate" },
    ],
  },
];

export default function ProfilePage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleToggle = (label: string, value: boolean) => {
    console.log(`${label} toggled to:`, value);
    if (label === "Notifications") setNotifications(value);
    if (label === "Dark Mode") {
      setDarkMode(value);
      document.documentElement.classList.toggle("dark", value);
    }
  };

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="px-4 py-3">
          <h1 className="text-lg font-medium">Profile</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="text-2xl">JD</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold">John Doe</h2>
              <p className="text-sm text-muted-foreground">john.doe@example.com</p>
              <Badge variant="secondary" className="mt-2">Premium Member</Badge>
            </div>
            <Button variant="outline" size="sm" data-testid="button-edit-profile">
              Edit
            </Button>
          </div>
        </Card>

        {settingsSections.map((section) => (
          <div key={section.title} className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground px-2">
              {section.title}
            </h3>
            <Card className="divide-y divide-card-border">
              {section.items.map((item) => (
                <div
                  key={item.label}
                  className="p-4 flex items-center gap-4 hover-elevate"
                  data-testid={`setting-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  <span className="material-icons text-primary">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">{item.label}</div>
                    {item.description && (
                      <div className="text-sm text-muted-foreground">{item.description}</div>
                    )}
                  </div>
                  {item.action === "toggle" ? (
                    <Switch
                      checked={item.label === "Notifications" ? notifications : darkMode}
                      onCheckedChange={(checked) => handleToggle(item.label, checked)}
                      data-testid={`toggle-${item.label.toLowerCase().replace(" ", "-")}`}
                    />
                  ) : (
                    <span className="material-icons text-muted-foreground">chevron_right</span>
                  )}
                </div>
              ))}
            </Card>
          </div>
        ))}

        <Button variant="destructive" className="w-full" data-testid="button-logout">
          <span className="material-icons mr-2">logout</span>
          Sign Out
        </Button>
      </div>
    </div>
  );
}
