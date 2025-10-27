import { Link, useLocation } from "wouter";

interface NavItem {
  path: string;
  icon: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: "/", icon: "home", label: "Home" },
  { path: "/stations", icon: "ev_station", label: "Stations" },
  { path: "/trip", icon: "route", label: "Trip" },
  { path: "/wallet", icon: "account_balance_wallet", label: "Wallet" },
  { path: "/profile", icon: "person", label: "Profile" },
];

export default function BottomNavigation() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-card-border h-16 flex items-center justify-around z-50">
      {navItems.map((item) => {
        const isActive = location === item.path;
        return (
          <Link key={item.path} href={item.path}>
            <a
              data-testid={`nav-${item.label.toLowerCase()}`}
              className="flex flex-col items-center justify-center gap-0.5 px-3 py-1 hover-elevate rounded-lg transition-colors min-w-[60px]"
            >
              <span
                className={`material-icons text-2xl ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.icon}
              </span>
              <span
                className={`text-xs font-medium ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </span>
            </a>
          </Link>
        );
      })}
    </nav>
  );
}
