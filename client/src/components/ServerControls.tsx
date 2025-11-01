import { useState } from "react";
import { Play, Square, RotateCw, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ServerControlsProps {
  onStart?: () => void;
  onStop?: () => void;
  onRestart?: () => void;
  onKill?: () => void;
}

export function ServerControls({ onStart, onStop, onRestart, onKill }: ServerControlsProps) {
  const [status, setStatus] = useState<'online' | 'offline' | 'starting' | 'stopping'>('online');

  const handleStart = () => {
    setStatus('starting');
    if (onStart) {
      onStart();
    } else {
      console.log('Server starting...');
      setTimeout(() => setStatus('online'), 2000);
    }
  };

  const handleStop = () => {
    setStatus('stopping');
    if (onStop) {
      onStop();
    } else {
      console.log('Server stopping...');
      setTimeout(() => setStatus('offline'), 2000);
    }
  };

  const handleRestart = () => {
    setStatus('stopping');
    if (onRestart) {
      onRestart();
    } else {
      console.log('Server restarting...');
      setTimeout(() => {
        setStatus('starting');
        setTimeout(() => setStatus('online'), 2000);
      }, 2000);
    }
  };

  const handleKill = () => {
    setStatus('offline');
    if (onKill) {
      onKill();
    } else {
      console.log('Server killed');
    }
  };

  const getStatusBadge = () => {
    switch (status) {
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
            disabled={status === 'online' || status === 'starting'}
            className="w-full"
            data-testid="button-start-server"
          >
            <Play className="w-4 h-4 mr-2" />
            Start
          </Button>
          <Button
            onClick={handleStop}
            disabled={status === 'offline' || status === 'stopping'}
            variant="destructive"
            className="w-full"
            data-testid="button-stop-server"
          >
            <Square className="w-4 h-4 mr-2" />
            Stop
          </Button>
          <Button
            onClick={handleRestart}
            disabled={status === 'offline'}
            variant="secondary"
            className="w-full"
            data-testid="button-restart-server"
          >
            <RotateCw className="w-4 h-4 mr-2" />
            Restart
          </Button>
          <Button
            onClick={handleKill}
            disabled={status === 'offline'}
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
