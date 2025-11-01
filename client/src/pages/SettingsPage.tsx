import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Settings, Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Server Settings</h1>
        <p className="text-muted-foreground mt-1">
          Configure server properties and startup parameters
        </p>
      </div>

      <Card className="backdrop-blur-md">
        <CardHeader>
          <CardTitle>Startup Configuration</CardTitle>
          <CardDescription>
            Configure Java startup parameters and memory allocation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="java-args">Java Arguments</Label>
            <Input
              id="java-args"
              defaultValue="-Xms1G -Xmx2G -jar server.jar"
              className="font-mono text-sm"
              data-testid="input-java-args"
            />
            <p className="text-xs text-muted-foreground">
              Example: -Xms1G -Xmx2G sets minimum 1GB and maximum 2GB RAM
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="server-jar">Server JAR File</Label>
            <Input
              id="server-jar"
              defaultValue="server.jar"
              data-testid="input-server-jar"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-md">
        <CardHeader>
          <CardTitle>Server Properties</CardTitle>
          <CardDescription>
            Basic server configuration from server.properties
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="server-port">Server Port</Label>
              <Input
                id="server-port"
                type="number"
                defaultValue="25726"
                data-testid="input-server-port"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="max-players">Max Players</Label>
              <Input
                id="max-players"
                type="number"
                defaultValue="20"
                data-testid="input-max-players"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty</Label>
              <Input
                id="difficulty"
                defaultValue="normal"
                data-testid="input-difficulty"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gamemode">Game Mode</Label>
              <Input
                id="gamemode"
                defaultValue="survival"
                data-testid="input-gamemode"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="space-y-0.5">
              <Label htmlFor="online-mode">Online Mode</Label>
              <p className="text-xs text-muted-foreground">
                Verify player authentication with Mojang
              </p>
            </div>
            <Switch id="online-mode" defaultChecked data-testid="switch-online-mode" />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="whitelist">Whitelist</Label>
              <p className="text-xs text-muted-foreground">
                Only allow whitelisted players to join
              </p>
            </div>
            <Switch id="whitelist" data-testid="switch-whitelist" />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="pvp">PvP</Label>
              <p className="text-xs text-muted-foreground">
                Enable player vs player combat
              </p>
            </div>
            <Switch id="pvp" defaultChecked data-testid="switch-pvp" />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button data-testid="button-save-settings">
          <Save className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
