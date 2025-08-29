import { Link, useLocation } from "wouter";
import { BarChart3, MessageCircle, Bell, User } from "lucide-react";
import haloLogoPath from "@assets/Halo_Logo.png";
import NotificationBell from "./NotificationBell";
import SettingsDropdown from "./SettingsDropdown";
import QuickSearch from "./QuickSearch";

export default function TopNavigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: BarChart3 },
    { path: "/chat", label: "Halo AI Assistant", icon: MessageCircle },
    { path: "/alerts", label: "Alerts", icon: Bell },
  ];

  return (
    <header className="top-nav">
      <div className="px-6 py-8">
        {/* Top Row: Logo, Search, and User Actions */}
        <div className="flex items-center justify-between mb-6">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <img 
                src={haloLogoPath} 
                alt="Halo Logo" 
                className="w-48 h-40 object-contain"
                style={{ objectPosition: 'center' }}
              />
              <div>
                <h1 className="text-xl font-bold text-primary">Halo</h1>
                <p className="text-sm text-muted-foreground">AI & Analytics Platform</p>
              </div>
            </div>
          </div>

          {/* Quick Search */}
          <div className="flex-1 max-w-md mx-8">
            <QuickSearch />
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <NotificationBell />
            <SettingsDropdown />
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 halo-gradient rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">John Doe</p>
                <p className="text-xs text-muted-foreground">Analyst</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Navigation Tabs */}
        <nav className="flex items-center space-x-1 border-t border-gray-200 pt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.path} href={item.path} className={`nav-tab ${isActive ? 'active' : ''}`}>
                <Icon className="mr-2 h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}