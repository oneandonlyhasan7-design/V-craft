import { ServerConsole } from "@/components/ServerConsole";
import { ServerControls } from "@/components/ServerControls";
import { ResourceMonitor } from "@/components/ResourceMonitor";

export default function ConsolePage() {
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
            <ServerConsole />
          </div>
        </div>
        <div>
          <ServerControls />
        </div>
      </div>
    </div>
  );
}
