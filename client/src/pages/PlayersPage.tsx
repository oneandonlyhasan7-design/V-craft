import { PlayerList } from "@/components/PlayerList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserPlus, UserX } from "lucide-react";

export default function PlayersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Player Management</h1>
        <p className="text-muted-foreground mt-1">
          Manage online players, permissions, and access control
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online Players</CardTitle>
            <div className="p-2 rounded-md bg-green-400/10">
              <Users className="w-4 h-4 text-green-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-online-count">0</div>
            <p className="text-xs text-muted-foreground">of 20 max players</p>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Whitelisted</CardTitle>
            <div className="p-2 rounded-md bg-blue-400/10">
              <UserPlus className="w-4 h-4 text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-whitelist-count">0</div>
            <p className="text-xs text-muted-foreground">players allowed</p>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Banned</CardTitle>
            <div className="p-2 rounded-md bg-red-400/10">
              <UserX className="w-4 h-4 text-red-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-banned-count">0</div>
            <p className="text-xs text-muted-foreground">players banned</p>
          </CardContent>
        </Card>
      </div>

      <PlayerList />
    </div>
  );
}
