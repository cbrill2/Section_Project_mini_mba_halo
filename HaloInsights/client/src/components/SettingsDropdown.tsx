import { useState } from "react";
import { Settings, User, Shield, Bell, Palette, HelpCircle, LogOut, Database, Key, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

interface SettingItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  action?: () => void;
  type: "action" | "toggle" | "separator";
  enabled?: boolean;
  description?: string;
}

export default function SettingsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState(true);

  const settingItems: SettingItem[] = [
    {
      id: "profile",
      label: "Profile Settings",
      icon: <User className="h-4 w-4" />,
      type: "action",
      description: "Manage your account and preferences",
      action: () => {
        console.log("Opening profile settings");
        setIsOpen(false);
      }
    },
    {
      id: "security",
      label: "Security & Privacy",
      icon: <Shield className="h-4 w-4" />,
      type: "action",
      description: "Two-factor authentication and privacy settings",
      action: () => {
        console.log("Opening security settings");
        setIsOpen(false);
      }
    },
    {
      id: "separator1",
      label: "",
      icon: null,
      type: "separator"
    },
    {
      id: "notifications",
      label: "Email Notifications",
      icon: <Mail className="h-4 w-4" />,
      type: "toggle",
      enabled: notificationsEnabled,
      description: "Receive email alerts for data changes"
    },
    {
      id: "autorefresh",
      label: "Auto Refresh",
      icon: <Database className="h-4 w-4" />,
      type: "toggle",
      enabled: autoRefreshEnabled,
      description: "Automatically refresh dashboard data"
    },
    {
      id: "separator2",
      label: "",
      icon: null,
      type: "separator"
    },
    {
      id: "apikeys",
      label: "API Keys",
      icon: <Key className="h-4 w-4" />,
      type: "action",
      description: "Manage Snowflake and integration keys",
      action: () => {
        console.log("Opening API keys");
        setIsOpen(false);
      }
    },
    {
      id: "appearance",
      label: "Appearance",
      icon: <Palette className="h-4 w-4" />,
      type: "action",
      description: "Customize theme and layout preferences",
      action: () => {
        console.log("Opening appearance settings");
        setIsOpen(false);
      }
    },
    {
      id: "separator3",
      label: "",
      icon: null,
      type: "separator"
    },
    {
      id: "help",
      label: "Help & Support",
      icon: <HelpCircle className="h-4 w-4" />,
      type: "action",
      description: "Documentation and support resources",
      action: () => {
        console.log("Opening help");
        setIsOpen(false);
      }
    },
    {
      id: "logout",
      label: "Sign Out",
      icon: <LogOut className="h-4 w-4" />,
      type: "action",
      description: "Sign out of your Halo account",
      action: () => {
        console.log("Signing out");
        setIsOpen(false);
      }
    }
  ];

  const handleToggle = (itemId: string) => {
    switch (itemId) {
      case "notifications":
        setNotificationsEnabled(!notificationsEnabled);
        break;
      case "darkmode":
        setDarkModeEnabled(!darkModeEnabled);
        break;
      case "autorefresh":
        setAutoRefreshEnabled(!autoRefreshEnabled);
        break;
    }
  };

  const renderSettingItem = (item: SettingItem) => {
    if (item.type === "separator") {
      return <Separator key={item.id} className="my-2" />;
    }

    if (item.type === "toggle") {
      return (
        <div 
          key={item.id}
          className="flex items-center justify-between p-3 hover:bg-secondary/10 rounded-lg transition-colors cursor-pointer"
          onClick={() => handleToggle(item.id)}
        >
          <div className="flex items-center space-x-3 flex-1">
            <div className="text-secondary-foreground">
              {item.icon}
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm text-foreground">{item.label}</p>
              {item.description && (
                <p className="text-xs text-muted-foreground">{item.description}</p>
              )}
            </div>
          </div>
          <Switch 
            checked={item.enabled} 
            onCheckedChange={() => handleToggle(item.id)}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      );
    }

    return (
      <button
        key={item.id}
        className={`w-full text-left p-3 hover:bg-secondary/10 rounded-lg transition-colors ${
          item.id === "logout" ? "hover:bg-red-50 hover:text-red-600" : ""
        }`}
        onClick={item.action}
      >
        <div className="flex items-center space-x-3">
          <div className={`${item.id === "logout" ? "text-red-500" : "text-secondary-foreground"}`}>
            {item.icon}
          </div>
          <div className="flex-1">
            <p className={`font-medium text-sm ${item.id === "logout" ? "text-red-600" : "text-foreground"}`}>
              {item.label}
            </p>
            {item.description && (
              <p className="text-xs text-muted-foreground">{item.description}</p>
            )}
          </div>
        </div>
      </button>
    );
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="relative p-2 hover:bg-secondary/10"
        >
          <Settings className="h-5 w-5 text-primary" />
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-80 p-0" align="end">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <Settings className="h-5 w-5 mr-2 text-primary" />
              Settings
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-3 space-y-1">
            {settingItems.map(renderSettingItem)}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}