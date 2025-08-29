import { apiRequest } from "./queryClient";
import type { Alert, InsertAlert } from "@shared/schema";

export const alertsApi = {
  getAll: async (): Promise<Alert[]> => {
    const response = await apiRequest("GET", "/api/alerts");
    return response.json();
  },

  getActive: async (): Promise<Alert[]> => {
    const response = await apiRequest("GET", "/api/alerts/active");
    return response.json();
  },

  create: async (alert: InsertAlert): Promise<Alert> => {
    const response = await apiRequest("POST", "/api/alerts", alert);
    return response.json();
  },

  update: async (id: number, alert: Partial<InsertAlert>): Promise<Alert> => {
    const response = await apiRequest("PATCH", `/api/alerts/${id}`, alert);
    return response.json();
  },

  delete: async (id: number): Promise<void> => {
    await apiRequest("DELETE", `/api/alerts/${id}`);
  },
};

export const chatApi = {
  sendMessage: async (message: string): Promise<{ message: string; timestamp: string }> => {
    const response = await apiRequest("POST", "/api/chat", { message });
    return response.json();
  },
};

export const dashboardApi = {
  getStats: async (): Promise<{
    missionUptime: string;
    missionUptimeChange: string;
    activeSpacecraft: string;
    activeSpacecraftChange: string;
    signalIntegrity: string;
    signalIntegrityChange: string;
    criticalAlerts: string;
    criticalAlertsChange: string;
  }> => {
    const response = await apiRequest("GET", "/api/dashboard/stats");
    return response.json();
  },
};

export const insightsApi = {
  getDataInsights: async (): Promise<{
    revenue_insight: string;
    user_insight: string;
    quality_insight: string;
  }> => {
    const response = await apiRequest("GET", "/api/insights");
    return response.json();
  },
};
