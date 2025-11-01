import { Activity, Cpu, HardDrive, Wifi } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getSocket } from "@/lib/socket";
import type { ResourceStats } from "@shared/schema";

export function ResourceMonitor() {
  const socket = getSocket();

  const { data: stats, refetch } = useQuery<ResourceStats>({
    queryKey: ['/api/stats'],
  });

  useEffect(() => {
    socket.on("stats:update", () => {
      refetch();
    });

    return () => {
      socket.off("stats:update");
    };
  }, [socket, refetch]);

  const defaultStats: ResourceStats = stats || {
    cpu: 0,
    ram: 0,
    disk: 0.36,
    network: 0
  };

  const resources = [
    {
      title: "CPU Load",
      value: `${defaultStats.cpu}%`,
      icon: Cpu,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      testId: "cpu"
    },
    {
      title: "RAM Usage",
      value: `${defaultStats.ram}%`,
      icon: Activity,
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      testId: "ram"
    },
    {
      title: "Disk Usage",
      value: `${defaultStats.disk}%`,
      icon: HardDrive,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      testId: "disk"
    },
    {
      title: "Network",
      value: `${defaultStats.network.toFixed(2)} MB/s`,
      icon: Wifi,
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      testId: "network"
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {resources.map((resource) => (
        <Card key={resource.title} className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{resource.title}</CardTitle>
            <div className={`p-2 rounded-md ${resource.bgColor}`}>
              <resource.icon className={`w-4 h-4 ${resource.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid={`text-${resource.testId}-value`}>
              {resource.value}
            </div>
            <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
              <div 
                className={`h-full ${resource.bgColor.replace('/10', '')}`}
                style={{ 
                  width: resource.title === "Network" ? '50%' : `${parseFloat(resource.value)}%` 
                }}
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
