import { useState, useEffect } from "react";
import { Play, Square, RotateCw, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { getSocket } from "@/lib/socket";
import { useToast } from "@/hooks/use-toast";
import type { ServerStatus } from "@shared/schema";

export function ServerControls() {
  const { toast } = useToast();
  const socket = getSocket();

  const { data: status, refetch } = useQuery<ServerStatus>({
    queryKey: ['/api/status'],
  });

  useEffect(() => {
    socket.on("status:update", () => {
      refetch();
    });

    return () => {
      socket.off("status:update");
    };
  }, [socket, refetch]);

  const currentStatus = status?.status || 'offline';

  const handleStart = async () => {
    try {
      await apiRequest('POST', '/api/server/start', { javaArgs: 'start' });
      
      toast({
        title: "Server Starting",
        description: "The server is starting up...",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to start server",
        variant: "destructive",
      });
    }
  };

  const handleStop = async () => {
    try {
      await apiRequest('POST', '/api/server/stop');
      
      toast({
        title: "Server Stopping",
        description: "The server is shutting down...",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to stop server",
        variant: "destructive",
      });
    }
  };

  const handleRestart = async () => {
    try {
      await apiRequest('POST', '/api/server/restart');
      
      toast({
        title: "Server Restarting",
        description: "The server is restarting...",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to restart server",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = () => {
    switch (currentStatus) {
      case 'online':
        return <Badge className="bg-green-500 hover:bg-green-600">Online</Badge>;
      case 'offline':
        return <Badge variant="secondary">Offline</Badge>;
      case 'starting':
        return <Badge className="bg-blue-500 hover:bg-blue-600">Starting</Badge>;
      case 'stopping':
        return <Badge className="bg-orange-500 hover:bg-orange-600">Stopping</Badge>;
    }
  };

  return (
    <Card className="backdrop-blur-md">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Server Controls</CardTitle>
          <div data-testid="badge-server-status">{getStatusBadge()}</div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={handleStart}
            disabled={currentStatus === 'online' || currentStatus === 'starting'}
            className="w-full"
            data-testid="button-start-server"
          >
            <Play className="w-4 h-4 mr-2" />
            Start
          </Button>
          <Button
            onClick={handleStop}
            disabled={currentStatus === 'offline' || currentStatus === 'stopping'}
            variant="destructive"
            className="w-full"
            data-testid="button-stop-server"
          >
            <Square className="w-4 h-4 mr-2" />
            Stop
          </Button>
          <Button
            onClick={handleRestart}
            disabled={currentStatus === 'offline'}
            variant="secondary"
            className="w-full"
            data-testid="button-restart-server"
          >
            <RotateCw className="w-4 h-4 mr-2" />
            Restart
          </Button>
          <Button
            onClick={handleStop}
            disabled={currentStatus === 'offline'}
            variant="outline"
            className="w-full"
            data-testid="button-kill-server"
          >
            <Power className="w-4 h-4 mr-2" />
            Kill
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
