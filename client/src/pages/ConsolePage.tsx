import { ServerConsole } from "@/components/ServerConsole";
import { ServerControls } from "@/components/ServerControls";
import { ResourceMonitor } from "@/components/ResourceMonitor";
import type { ConsoleLog } from "@shared/schema";

export default function ConsolePage() {
  const mockLogs: ConsoleLog[] = [
    { id: '1', timestamp: '17:22:10', message: 'Starting Minecraft server version 1.20.4', type: 'info' },
    { id: '2', timestamp: '17:22:11', message: 'Loading properties from server.properties', type: 'info' },
    { id: '3', timestamp: '17:22:12', message: 'Default game type: SURVIVAL', type: 'info' },
    { id: '4', timestamp: '17:22:13', message: 'Generating keypair', type: 'info' },
    { id: '5', timestamp: '17:22:14', message: 'Starting Minecraft server on *:25726', type: 'info' },
    { id: '6', timestamp: '17:22:15', message: 'Using epoll channel type', type: 'info' },
    { id: '7', timestamp: '17:22:16', message: 'Preparing level "world"', type: 'info' },
    { id: '8', timestamp: '17:22:18', message: 'Preparing start region for dimension minecraft:overworld', type: 'info' },
    { id: '9', timestamp: '17:22:21', message: 'Time elapsed: 2934 ms', type: 'info' },
    { id: '10', timestamp: '17:22:21', message: 'Done (5.234s)! For help, type "help"', type: 'success' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Server Console</h1>
        <p className="text-muted-foreground mt-1">
          Real-time server console and command execution
        </p>
      </div>

      <ResourceMonitor />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="h-[600px]">
            <ServerConsole logs={mockLogs} />
          </div>
        </div>
        <div>
          <ServerControls />
        </div>
      </div>
    </div>
  );
}
