import { ResourceMonitor } from "@/components/ResourceMonitor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Clock, Zap } from "lucide-react";

export default function MonitoringPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Server Monitoring</h1>
        <p className="text-muted-foreground mt-1">
          Real-time performance metrics and resource usage
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Uptime</CardTitle>
            <div className="p-2 rounded-md bg-green-400/10">
              <Clock className="w-4 h-4 text-green-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-uptime">3h 42m</div>
            <p className="text-xs text-muted-foreground">since last restart</p>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">TPS</CardTitle>
            <div className="p-2 rounded-md bg-blue-400/10">
              <Activity className="w-4 h-4 text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-tps">20.0</div>
            <p className="text-xs text-muted-foreground">ticks per second</p>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Performance</CardTitle>
            <div className="p-2 rounded-md bg-purple-400/10">
              <Zap className="w-4 h-4 text-purple-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-performance">Excellent</div>
            <p className="text-xs text-muted-foreground">overall status</p>
          </CardContent>
        </Card>
      </div>

      <ResourceMonitor />

      <Card className="backdrop-blur-md">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-xs opacity-70">[17:27:34]</span>
              <span>Auto-refresh every 30 seconds</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-xs opacity-70">[17:07:07]</span>
              <span>Server started successfully</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
