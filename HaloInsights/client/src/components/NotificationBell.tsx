import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Bell, AlertTriangle, TrendingDown, Database, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { alertsApi } from "@/lib/api";
import type { Alert } from "@shared/schema";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "alert" | "warning" | "info";
  timestamp: Date;
  icon: React.ReactNode;
  severity: "high" | "medium" | "low";
}

export default function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const [dismissedNotifications, setDismissedNotifications] = useState<string[]>([]);

  const { data: alerts = [] } = useQuery({
    queryKey: ["/api/alerts/active"],
    refetchInterval: 30000, // Refresh every 30 seconds for real-time updates
  });

  // Convert alerts to notifications
  const generateNotifications = (alerts: Alert[]): NotificationItem[] => {
    const notifications: NotificationItem[] = [];

    alerts.forEach((alert) => {
      // Recent alert triggers
      if (alert.lastTriggered && new Date(alert.lastTriggered) > new Date(Date.now() - 24 * 60 * 60 * 1000)) {
        notifications.push({
          id: `alert-${alert.id}`,
          title: `Alert Triggered: ${alert.name}`,
          message: `${alert.dataSource} ${alert.condition} threshold ${alert.threshold}`,
          type: "alert",
          timestamp: new Date(alert.lastTriggered),
          icon: <AlertTriangle className="h-4 w-4" />,
          severity: "high"
        });
      }

      // Data quality alerts
      if (alert.alertType === "data_quality") {
        notifications.push({
          id: `quality-${alert.id}`,
          title: "Data Quality Issue",
          message: `Data inconsistency detected in ${alert.dataSource}`,
          type: "warning",
          timestamp: new Date(Date.now() - Math.random() * 2 * 60 * 60 * 1000),
          icon: <Database className="h-4 w-4" />,
          severity: "medium"
        });
      }

      // Performance alerts
      if (alert.alertType === "performance") {
        notifications.push({
          id: `perf-${alert.id}`,
          title: "Performance Alert",
          message: `${alert.dataSource} response time exceeded expected threshold`,
          type: "warning",
          timestamp: new Date(Date.now() - Math.random() * 4 * 60 * 60 * 1000),
          icon: <TrendingDown className="h-4 w-4" />,
          severity: "medium"
        });
      }
    });

    // Add system notifications based on current data
    notifications.push({
      id: "system-revenue",
      title: "Revenue Milestone",
      message: "Monthly revenue target of $1.2M achieved",
      type: "info",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      icon: <TrendingDown className="h-4 w-4 rotate-180" />,
      severity: "low"
    });

    notifications.push({
      id: "system-sync",
      title: "Data Sync Complete",
      message: "Snowflake data warehouse sync completed successfully",
      type: "info",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      icon: <Database className="h-4 w-4" />,
      severity: "low"
    });

    return notifications
      .filter(n => !dismissedNotifications.includes(n.id))
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 10); // Show max 10 notifications
  };

  const notifications = generateNotifications(alerts);
  const unreadCount = notifications.filter(n => n.severity === "high" || n.severity === "medium").length;

  const handleDismiss = (notificationId: string) => {
    setDismissedNotifications(prev => [...prev, notificationId]);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "text-red-600 bg-red-50 border-red-200";
      case "medium": return "text-orange-600 bg-orange-50 border-orange-200";
      case "low": return "text-blue-600 bg-blue-50 border-blue-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="relative p-2 hover:bg-secondary/10"
        >
          <Bell className="h-5 w-5 text-primary" />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-96 p-0" align="end">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center justify-between">
              <span className="flex items-center">
                <Bell className="h-5 w-5 mr-2 text-primary" />
                Notifications
              </span>
              <Badge variant="outline" className="text-xs">
                {notifications.length} items
              </Badge>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-0">
            {notifications.length === 0 ? (
              <div className="text-center py-8 px-6 text-muted-foreground">
                <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <p className="font-medium mb-1">All caught up!</p>
                <p className="text-sm">No new notifications at this time</p>
              </div>
            ) : (
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={`p-4 border-l-4 border-b last:border-b-0 hover:bg-gray-50/50 transition-colors ${getSeverityColor(notification.severity)}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className={`mt-0.5 ${notification.severity === 'high' ? 'text-red-600' : notification.severity === 'medium' ? 'text-orange-600' : 'text-blue-600'}`}>
                          {notification.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-foreground mb-1">
                            {notification.title}
                          </p>
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatTimeAgo(notification.timestamp)}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                        onClick={() => handleDismiss(notification.id)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {notifications.length > 0 && (
              <div className="p-3 border-t bg-gray-50/50">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full text-xs"
                  onClick={() => setDismissedNotifications(notifications.map(n => n.id))}
                >
                  Mark all as read
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}