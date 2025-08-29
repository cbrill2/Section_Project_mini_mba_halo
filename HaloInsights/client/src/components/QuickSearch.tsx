import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, BarChart3, Bell, MessageCircle, Database, TrendingUp, Calendar, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { alertsApi, dashboardApi } from "@/lib/api";
import { useLocation } from "wouter";
import type { Alert } from "@shared/schema";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: "dashboard" | "alert" | "chart" | "report" | "user" | "setting";
  category: string;
  url?: string;
  icon: React.ReactNode;
  metadata?: Record<string, any>;
  relevance: number;
}

export default function QuickSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const { data: alerts = [] } = useQuery<Alert[]>({
    queryKey: ["/api/alerts/active"],
  });

  const { data: dashboardStats } = useQuery<{
    totalRevenue: string;
    totalUsers: string;
    dataQuality: string;
    alertsTriggered: string;
  }>({
    queryKey: ["/api/dashboard/stats"],
  });

  // Generate comprehensive search results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    const results: SearchResult[] = [];

    // Dashboard and analytics results
    const dashboardItems = [
      {
        id: "dashboard-main",
        title: "Main Dashboard",
        description: "Overview of key metrics, revenue, and performance indicators",
        type: "dashboard" as const,
        category: "Analytics",
        url: "/",
        icon: <BarChart3 className="h-4 w-4" />,
        metadata: { revenue: dashboardStats?.totalRevenue || "1.2M", users: dashboardStats?.totalUsers || "15.8K" },
        relevance: 0
      },
      {
        id: "revenue-analysis",
        title: "Revenue Analysis",
        description: "Detailed revenue trends and forecasting dashboard",
        type: "chart" as const,
        category: "Financial",
        url: "/",
        icon: <TrendingUp className="h-4 w-4" />,
        metadata: { type: "financial", period: "monthly" },
        relevance: 0
      },
      {
        id: "user-analytics",
        title: "User Analytics",
        description: "Customer behavior and engagement metrics",
        type: "chart" as const,
        category: "User Insights",
        url: "/",
        icon: <User className="h-4 w-4" />,
        metadata: { type: "behavioral", active_users: dashboardStats?.totalUsers || "15.8K" },
        relevance: 0
      },
      {
        id: "data-quality",
        title: "Data Quality Dashboard",
        description: "Monitor data integrity and quality across sources",
        type: "dashboard" as const,
        category: "Data Management",
        url: "/",
        icon: <Database className="h-4 w-4" />,
        metadata: { quality_score: "98.5%" },
        relevance: 0
      }
    ];

    // Add dashboard items that match search
    dashboardItems.forEach(item => {
      const titleMatch = item.title.toLowerCase().includes(query);
      const descMatch = item.description.toLowerCase().includes(query);
      const categoryMatch = item.category.toLowerCase().includes(query);
      
      if (titleMatch || descMatch || categoryMatch) {
        item.relevance = titleMatch ? 3 : descMatch ? 2 : 1;
        results.push(item);
      }
    });

    // Alert results
    alerts.forEach((alert: Alert) => {
      const alertMatch = alert.name.toLowerCase().includes(query) ||
                        alert.dataSource.toLowerCase().includes(query) ||
                        alert.alertType.toLowerCase().includes(query);
      
      if (alertMatch) {
        results.push({
          id: `alert-${alert.id}`,
          title: alert.name,
          description: `${alert.alertType} alert for ${alert.dataSource} - ${alert.condition}`,
          type: "alert",
          category: "Monitoring",
          url: "/alerts",
          icon: <Bell className="h-4 w-4" />,
          metadata: { 
            threshold: alert.threshold, 
            status: alert.isActive ? "active" : "inactive",
            lastTriggered: alert.lastTriggered 
          },
          relevance: alert.name.toLowerCase().includes(query) ? 3 : 2
        });
      }
    });

    // Chat and AI results
    const aiItems = [
      {
        id: "ai-chat",
        title: "Snowflake Cortex AI Chat",
        description: "Ask questions about your data using natural language",
        type: "chart" as const,
        category: "AI Assistant",
        url: "/chat",
        icon: <MessageCircle className="h-4 w-4" />,
        metadata: { type: "ai_powered" },
        relevance: 0
      },
      {
        id: "data-insights",
        title: "AI Data Insights",
        description: "Automated insights and recommendations from your data",
        type: "report" as const,
        category: "AI Analytics",
        url: "/chat",
        icon: <Database className="h-4 w-4" />,
        metadata: { type: "automated_insights" },
        relevance: 0
      }
    ];

    aiItems.forEach(item => {
      const match = item.title.toLowerCase().includes(query) ||
                   item.description.toLowerCase().includes(query) ||
                   query.includes("ai") || query.includes("chat") || query.includes("cortex");
      
      if (match) {
        item.relevance = item.title.toLowerCase().includes(query) ? 3 : 2;
        results.push(item);
      }
    });

    // System and settings results
    if (query.includes("setting") || query.includes("config") || query.includes("profile")) {
      results.push({
        id: "settings",
        title: "Settings & Configuration",
        description: "Manage your profile, security, and system preferences",
        type: "setting",
        category: "System",
        icon: <User className="h-4 w-4" />,
        metadata: { type: "system_config" },
        relevance: 2
      });
    }

    // Sort by relevance and return top results
    return results
      .sort((a, b) => b.relevance - a.relevance)
      .slice(0, 8);
  }, [searchQuery, alerts, dashboardStats]);

  const handleResultClick = (result: SearchResult) => {
    if (result.url) {
      setLocation(result.url);
    }
    setIsOpen(false);
    setSearchQuery("");
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "dashboard": return "bg-blue-100 text-blue-700";
      case "alert": return "bg-red-100 text-red-700";
      case "chart": return "bg-green-100 text-green-700";
      case "report": return "bg-purple-100 text-purple-700";
      case "setting": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  // Keyboard shortcut handling
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        setIsOpen(true);
      }
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          className="relative w-64 justify-start text-sm text-muted-foreground hover:bg-secondary/10 border-secondary/30"
        >
          <Search className="mr-2 h-4 w-4" />
          <span>Search dashboards, alerts...</span>
          <kbd className="pointer-events-none absolute right-2 top-2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-96 p-0" align="start">
        <Command className="rounded-lg border shadow-md">
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <CommandInput
              placeholder="Search dashboards, alerts, and more..."
              value={searchQuery}
              onValueChange={setSearchQuery}
              className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={() => setSearchQuery("")}
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
          
          <CommandList className="max-h-80 overflow-y-auto">
            {searchQuery && searchResults.length === 0 && (
              <CommandEmpty className="py-6 text-center text-sm">
                <div className="flex flex-col items-center space-y-2">
                  <Search className="h-8 w-8 text-muted-foreground" />
                  <p>No results found for "{searchQuery}"</p>
                  <p className="text-xs text-muted-foreground">
                    Try searching for dashboards, alerts, or analytics
                  </p>
                </div>
              </CommandEmpty>
            )}
            
            {!searchQuery && (
              <div className="p-4 text-sm text-muted-foreground">
                <p className="font-medium mb-2">Quick access:</p>
                <div className="space-y-1">
                  <p>• Search dashboards and reports</p>
                  <p>• Find alerts and monitoring</p>
                  <p>• Access AI chat and insights</p>
                  <p>• Navigate to settings</p>
                </div>
                <div className="mt-3 pt-3 border-t">
                  <p className="text-xs">Press <kbd className="px-1 py-0.5 bg-muted rounded">⌘K</kbd> to open search</p>
                </div>
              </div>
            )}

            {searchResults.length > 0 && (
              <CommandGroup heading="Search Results">
                {searchResults.map((result) => (
                  <CommandItem
                    key={result.id}
                    value={result.title}
                    onSelect={() => handleResultClick(result)}
                    className="flex items-start space-x-3 p-3 cursor-pointer"
                  >
                    <div className="mt-0.5 text-muted-foreground">
                      {result.icon}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium text-sm">{result.title}</p>
                        <Badge variant="outline" className={`text-xs ${getTypeColor(result.type)}`}>
                          {result.category}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {result.description}
                      </p>
                      {result.metadata && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {Object.entries(result.metadata).slice(0, 2).map(([key, value]) => (
                            <span key={key} className="text-xs bg-secondary/20 px-1.5 py-0.5 rounded">
                              {key}: {String(value)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}