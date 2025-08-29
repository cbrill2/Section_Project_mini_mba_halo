import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect, useRef } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Expand,
  MessageCircle,
  Bell,
  BarChart3,
} from "lucide-react";
import { dashboardApi } from "@/lib/api";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const tableauRef = useRef<HTMLDivElement>(null);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
    queryFn: dashboardApi.getStats,
  });

  useEffect(() => {
    // Tableau embed with CSS-based toolbar hiding
    if (tableauRef.current) {
      tableauRef.current.innerHTML = `
        <div class="dashboard-iframe-container tableau-no-toolbar" style="width: 100%; height: 1550px; position: relative; overflow: hidden; display: flex; justify-content: center; align-items: flex-start; padding: 0;">
          <iframe
            src="https://public.tableau.com/views/HaloDashboard_17501056597920/HaloSpacecraftDashboard?:embed=y&:display_count=no&:showVizHome=no&:origin=viz_share_link&:toolbar=no&:showTabs=n&:device=desktop&:size=1500,2000&:refresh=yes"
            style="width: 1500px; height: 2050px; border: none; transform: scale(0.78); transform-origin: center top; margin: 0; position: relative;"
            frameborder="0"
            allowfullscreen>
          </iframe>
        </div>
      `;
    }
  }, []);

  const statsCards = [
    {
      label: "Total Mission Uptime",
      value: stats?.missionUptime || "Loading...",
      change: stats?.missionUptimeChange || "",
      icon: CheckCircle,
      color: "hsl(var(--halo-purple))", // #4B0082
    },
    {
      label: "Active Spacecraft",
      value: stats?.activeSpacecraft || "Loading...",
      change: stats?.activeSpacecraftChange || "",
      icon: Users,
      color: "hsl(var(--halo-blue-dark))", // #00527C
    },
    {
      label: "Telemetry Signal Integrity",
      value: stats?.signalIntegrity || "Loading...",
      change: stats?.signalIntegrityChange || "",
      icon: BarChart3,
      color: "hsl(var(--halo-blue-dark))", // #00527C
    },
    {
      label: "Critical Alerts Logged",
      value: stats?.criticalAlerts || "Loading...",
      change: stats?.criticalAlertsChange || "",
      icon: AlertTriangle,
      color: "hsl(var(--halo-purple))", // #4B0082
    },
  ];

  return (
    <Layout
      title="Dashboard"
      subtitle="Monitor your data insights and analytics in real-time"
    >
      <div className="max-w-[1600px] mx-auto p-6 space-y-8">
        {/* Welcome Section */}
        <div
          className="halo-card p-8"
          style={{
            background:
              "linear-gradient(135deg, #B5D2E6 0%, rgba(181, 210, 230, 0.1) 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-2">
                Welcome to Halo
              </h2>
            </div>
            <div className="halo-gradient rounded-2xl p-6 text-white text-center min-w-[200px]">
              <div className="text-3xl font-bold text-white">98.5%</div>
              <div className="text-sm opacity-90">System Health</div>
            </div>
          </div>
        </div>

        {/* Dashboard Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {statsCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className="halo-card p-6 group cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 halo-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#000000]">
                      {card.label}
                    </p>
                    <p
                      className="text-3xl font-bold"
                      style={{ color: "#00527C" }}
                    >
                      {card.value}
                    </p>
                  </div>
                </div>
                {card.change && (
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 text-sm font-semibold bg-green-50 px-2 py-1 rounded-full">
                      {card.change}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      vs last month
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Tableau Dashboard Embed */}
        <div className="halo-card" style={{ height: "1700px", overflow: "hidden" }}>
          <div className="p-6 border-b border-secondary/20">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-primary mb-2">
                  Interactive Analytics Dashboard
                </h3>
                <p className="text-muted-foreground">
                  Real-time data visualization
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button className="halo-button-primary">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh Data
                </Button>
                <Button className="halo-button-primary">
                  <Expand className="h-4 w-4 mr-2" />
                  Full Screen
                </Button>
              </div>
            </div>
          </div>
          <div className="p-0">
            <div className="w-full">
              <div
                ref={tableauRef}
                className="w-full"
              >
                {/* Tableau dashboard will be injected here */}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="halo-card p-6 text-center">
            <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-primary mb-2">
              Halo AI Assistant
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Ask questions about your data using natural language
            </p>
            <Button
              className="halo-button-primary w-full"
              onClick={() => {
                setLocation("/chat");
                window.scrollTo(0, 0);
              }}
            >
              Launch Chat
            </Button>
          </div>

          <div className="halo-card p-6 text-center">
            <Bell className="h-12 w-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-primary mb-2">
              Halo Smart Alerts
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Set up automated monitoring for critical metrics
            </p>
            <Button
              className="halo-button-primary w-full"
              onClick={() => {
                setLocation("/alerts");
                window.scrollTo(0, 0);
              }}
            >
              Configure Alerts
            </Button>
          </div>

          <div className="halo-card p-6 text-center">
            <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-primary mb-2">Custom Reports</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Generate tailored analytics reports for stakeholders
            </p>
            <Button className="halo-button-primary w-full">
              Create Report
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
