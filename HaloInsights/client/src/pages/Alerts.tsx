import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Plus, Clock, Edit, Trash2, Bell, CheckCircle, Mail } from "lucide-react";
import { alertsApi } from "@/lib/api";
import { insertAlertSchema, type InsertAlert, type Alert } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

export default function Alerts() {
  const { toast } = useToast();
  
  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ["/api/alerts/active"],
    queryFn: alertsApi.getActive,
  });

  const form = useForm<InsertAlert>({
    resolver: zodResolver(insertAlertSchema),
    defaultValues: {
      name: "",
      dataSource: "",
      alertType: "threshold",
      condition: "greater",
      threshold: 0,
      startDate: "",
      endDate: "",
      emails: "",
      notifyTeam: false,
      isActive: true,
    },
  });

  const selectedAlertType = form.watch("alertType");

  const createAlertMutation = useMutation({
    mutationFn: alertsApi.create,
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Alert created successfully!",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/alerts/active"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create alert. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteAlertMutation = useMutation({
    mutationFn: alertsApi.delete,
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Alert deleted successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/alerts/active"] });
    },
    onError: () => {
      toast({
        title: "Error", 
        description: "Failed to delete alert. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertAlert) => {
    createAlertMutation.mutate(data);
  };

  const handleDeleteAlert = (id: number) => {
    if (window.confirm("Are you sure you want to delete this alert?")) {
      deleteAlertMutation.mutate(id);
    }
  };

  const getAlertStatusBadge = (alert: Alert) => {
    if (!alert.isActive) {
      return <Badge variant="secondary" className="bg-gray-100 text-gray-600">Paused</Badge>;
    }
    if (alert.lastTriggered) {
      return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>;
    }
    return <Badge variant="outline" className="border-secondary text-secondary-foreground">Active</Badge>;
  };

  const formatAlertCondition = (alert: Alert) => {
    switch (alert.name) {
      case "Overheating Component":
        return `${alert.dataSource} • greater ${alert.threshold}°C`;
      case "Anomaly Score Spike":
        return `${alert.dataSource} • anomaly_score > 0.${alert.threshold}`;
      case "Predicted Failure Within 7 Days":
        return `${alert.dataSource} • predicted_failure_date ≤ ${alert.threshold} days`;
      default:
        return `${alert.dataSource} • ${alert.condition} ${alert.threshold}`;
    }
  };

  return (
    <Layout title="Halo Smart Alerts" subtitle="Automated data monitoring and intelligent notifications">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Alert Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="halo-card p-6 text-center">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mx-auto mb-3">
              <Bell className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-foreground">{alerts.length}</h3>
            <p className="text-sm text-muted-foreground">Active Alerts</p>
          </div>
          
          <div className="halo-card p-6 text-center">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mx-auto mb-3">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-foreground">Real-time</h3>
            <p className="text-sm text-muted-foreground">Monitoring</p>
          </div>
          
          <div className="halo-card p-6 text-center">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-foreground">98.5%</h3>
            <p className="text-sm text-muted-foreground">Accuracy</p>
          </div>
          
          <div className="halo-card p-6 text-center">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mx-auto mb-3">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-foreground">Instant</h3>
            <p className="text-sm text-muted-foreground">Delivery</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Enhanced Alert Configuration Form */}
          <div className="lg:col-span-2">
            <div className="halo-card">
              <div className="p-6 border-b border-secondary/20">
                <h3 className="text-2xl font-semibold text-primary mb-2">Create Smart Alert</h3>
                <p className="text-muted-foreground">Set up automated monitoring with intelligent thresholds and notifications</p>
              </div>
              <div className="p-6">
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Alert Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">Alert Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter alert name..."
                      {...form.register("name")}
                    />
                    {form.formState.errors.name && (
                      <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  {/* Data Source */}
                  <div className="space-y-2">
                    <Label htmlFor="dataSource">Data Source</Label>
                    <Select onValueChange={(value) => form.setValue("dataSource", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select data source..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Space Telemetry Data">Space Telemetry Data</SelectItem>
                        <SelectItem value="Immigration and Visa Applicant Data">Immigration and Visa Applicant Data</SelectItem>
                        <SelectItem value="Applicant Risk Profiles">Applicant Risk Profiles</SelectItem>
                        <SelectItem value="Supplier Risk Signals">Supplier Risk Signals</SelectItem>
                        <SelectItem value="Personnel Readiness Scores">Personnel Readiness Scores</SelectItem>
                        <SelectItem value="Cyber Threat Log Fusion">Cyber Threat Log Fusion</SelectItem>
                        <SelectItem value="Operational Simulation Results">Operational Simulation Results</SelectItem>
                        <SelectItem value="Test Range Sensor Data">Test Range Sensor Data</SelectItem>
                        <SelectItem value="Multi-Sensor UAS Tracking Data">Multi-Sensor UAS Tracking Data</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Alert Type */}
                  <div className="space-y-3">
                    <Label>Alert Type</Label>
                    <RadioGroup
                      defaultValue="threshold"
                      onValueChange={(value) => form.setValue("alertType", value as "threshold" | "anomaly")}
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <Label className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-accent">
                          <RadioGroupItem value="threshold" />
                          <div>
                            <div className="font-medium">Threshold</div>
                            <div className="text-sm text-muted-foreground">Value crosses a limit</div>
                          </div>
                        </Label>
                        <Label className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-accent">
                          <RadioGroupItem value="anomaly" />
                          <div>
                            <div className="font-medium">Anomaly</div>
                            <div className="text-sm text-muted-foreground">Unusual patterns detected</div>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Dynamic Alert Configuration */}
                  {selectedAlertType === "threshold" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="condition">Threshold Condition</Label>
                        <Select onValueChange={(value) => form.setValue("condition", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select condition" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="greater_than">Greater than</SelectItem>
                            <SelectItem value="less_than">Less than</SelectItem>
                            <SelectItem value="equal_to">Equal to</SelectItem>
                            <SelectItem value="between">Between range</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="threshold">Threshold Value</Label>
                        <Input
                          id="threshold"
                          type="number"
                          placeholder="Enter threshold value..."
                          {...form.register("threshold", { valueAsNumber: true })}
                        />
                      </div>
                    </div>
                  )}

                  {selectedAlertType === "anomaly" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="condition">Anomaly Detection</Label>
                        <Select onValueChange={(value) => form.setValue("condition", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select detection type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="statistical_outlier">Statistical outlier</SelectItem>
                            <SelectItem value="pattern_deviation">Pattern deviation</SelectItem>
                            <SelectItem value="seasonal_anomaly">Seasonal anomaly</SelectItem>
                            <SelectItem value="trend_change">Trend change</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="threshold">Sensitivity Level</Label>
                        <Select onValueChange={(value) => form.setValue("threshold", parseInt(value))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select sensitivity" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Low (1)</SelectItem>
                            <SelectItem value="2">Medium (2)</SelectItem>
                            <SelectItem value="3">High (3)</SelectItem>
                            <SelectItem value="4">Very High (4)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {selectedAlertType === "data_quality" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="condition">Quality Check</Label>
                        <Select onValueChange={(value) => form.setValue("condition", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select quality metric" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="completeness">Data completeness</SelectItem>
                            <SelectItem value="accuracy">Data accuracy</SelectItem>
                            <SelectItem value="consistency">Data consistency</SelectItem>
                            <SelectItem value="freshness">Data freshness</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="threshold">Quality Threshold (%)</Label>
                        <Input
                          id="threshold"
                          type="number"
                          min="0"
                          max="100"
                          placeholder="Enter percentage..."
                          {...form.register("threshold", { valueAsNumber: true })}
                        />
                      </div>
                    </div>
                  )}

                  {selectedAlertType === "performance" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="condition">Performance Metric</Label>
                        <Select onValueChange={(value) => form.setValue("condition", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select metric" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="response_time">Response time</SelectItem>
                            <SelectItem value="query_duration">Query duration</SelectItem>
                            <SelectItem value="error_rate">Error rate</SelectItem>
                            <SelectItem value="throughput">Throughput</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="threshold">Performance Limit</Label>
                        <Input
                          id="threshold"
                          type="number"
                          placeholder="Enter limit (ms, %, req/s)..."
                          {...form.register("threshold", { valueAsNumber: true })}
                        />
                      </div>
                    </div>
                  )}

                  {/* Date Range */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        {...form.register("startDate")}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endDate">End Date</Label>
                      <Input
                        id="endDate"
                        type="date"
                        {...form.register("endDate")}
                      />
                    </div>
                  </div>

                  {/* Email Configuration */}
                  <div className="space-y-2">
                    <Label htmlFor="emails">Email Recipients</Label>
                    <Input
                      id="emails"
                      type="email"
                      placeholder="Enter email address..."
                      {...form.register("emails")}
                    />
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="notifyTeam"
                        onCheckedChange={(checked) => form.setValue("notifyTeam", !!checked)}
                      />
                      <Label htmlFor="notifyTeam" className="text-sm">Notify entire team</Label>
                    </div>
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex items-center space-x-3 pt-4">
                    <Button
                      type="submit"
                      disabled={createAlertMutation.isPending}
                      className="halo-gradient"
                    >
                      {createAlertMutation.isPending ? "Creating..." : "Create Alert"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => form.reset()}
                    >
                      Reset
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Active Alerts List */}
          <div className="lg:col-span-1">
            <div className="halo-card">
              <div className="p-6 border-b border-secondary/20">
                <h3 className="text-xl font-semibold text-primary">Active Alerts</h3>
                <p className="text-muted-foreground">Currently monitoring {alerts.length} alerts</p>
              </div>
              <div className="p-6">
                {isLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="border border-border rounded-lg p-4 animate-pulse">
                        <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-muted rounded w-1/2 mb-3"></div>
                        <div className="h-3 bg-muted rounded w-1/4"></div>
                      </div>
                    ))}
                  </div>
                ) : alerts.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No active alerts found.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {alerts.map((alert) => (
                      <div key={alert.id} className="border border-border rounded-lg p-4 bg-gray-50">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-foreground">{alert.name}</h5>
                          {getAlertStatusBadge(alert)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {formatAlertCondition(alert)}
                        </p>
                        <div className="flex items-center text-xs text-muted-foreground mb-3">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>
                            {alert.lastTriggered
                              ? `Last triggered: ${new Date(alert.lastTriggered).toLocaleDateString()}`
                              : "No recent triggers"}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline" className="text-xs border-border">
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs text-destructive hover:text-destructive border-border"
                            onClick={() => handleDeleteAlert(alert.id)}
                            disabled={deleteAlertMutation.isPending}
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
