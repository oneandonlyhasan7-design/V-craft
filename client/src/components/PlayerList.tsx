import { UserCircle, Shield, Ban, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Player } from "@shared/schema";

interface PlayerListProps {
  players?: Player[];
  onKick?: (player: Player) => void;
  onBan?: (player: Player) => void;
  onOp?: (player: Player) => void;
}

export function PlayerList({ players: propPlayers, onKick, onBan, onOp }: PlayerListProps) {
  const players = propPlayers || [];

  const handleAction = (action: string, player: Player) => {
    console.log(`${action} player:`, player.name);
    switch (action) {
      case 'kick':
        onKick?.(player);
        break;
      case 'ban':
        onBan?.(player);
        break;
      case 'op':
        onOp?.(player);
        break;
    }
  };

  return (
    <Card className="backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-base">Online Players ({players.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {players.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <UserCircle className="w-12 h-12 text-muted-foreground mb-3 opacity-50" />
            <p className="text-sm text-muted-foreground">No players online</p>
            <p className="text-xs text-muted-foreground mt-1">
              Waiting for players to connect...
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {players.map((player) => (
              <div
                key={player.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover-elevate"
                data-testid={`player-item-${player.name}`}
              >
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="text-xs">
                    {player.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{player.name}</p>
                  {player.joinedAt && (
                    <p className="text-xs text-muted-foreground">Joined {player.joinedAt}</p>
                  )}
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleAction('op', player)}
                    data-testid={`button-op-${player.name}`}
                  >
                    <Shield className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleAction('kick', player)}
                    data-testid={`button-kick-${player.name}`}
                  >
                    <UserX className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleAction('ban', player)}
                    data-testid={`button-ban-${player.name}`}
                  >
                    <Ban className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
