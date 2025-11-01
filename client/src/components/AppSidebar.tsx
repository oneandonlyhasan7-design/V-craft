import { useEffect } from "react";
import { 
  Server, 
  Terminal, 
  FileText, 
  Settings, 
  Users, 
  Activity,
  Database,
  HardDrive
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { getSocket } from "@/lib/socket";
import type { ServerStatus } from "@shared/schema";

const menuItems = [
  {
    title: "Console",
    url: "/",
    icon: Terminal,
  },
  {
    title: "File Manager",
    url: "/files",
    icon: FileText,
  },
  {
    title: "Players",
    url: "/players",
    icon: Users,
  },
  {
    title: "Monitoring",
    url: "/monitoring",
    icon: Activity,
  },
  {
    title: "Databases",
    url: "/databases",
    icon: Database,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const [location] = useLocation();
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

  const getStatusBadge = () => {
    const currentStatus = status?.status || 'offline';
    
    switch (currentStatus) {
      case 'online':
        return (
          <Badge variant="default" className="bg-green-500 hover:bg-green-600" data-testid="badge-sidebar-status">
            Online
          </Badge>
        );
      case 'offline':
        return (
          <Badge variant="secondary" data-testid="badge-sidebar-status">
            Offline
          </Badge>
        );
      case 'starting':
        return (
          <Badge className="bg-blue-500 hover:bg-blue-600" data-testid="badge-sidebar-status">
            Starting
          </Badge>
        );
      case 'stopping':
        return (
          <Badge className="bg-orange-500 hover:bg-orange-600" data-testid="badge-sidebar-status">
            Stopping
          </Badge>
        );
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
            <Server className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-semibold truncate">ServerPanel</h1>
            <p className="text-xs text-muted-foreground truncate">Minecraft Server</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Server Controls</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-nav-${item.title.toLowerCase().replace(' ', '-')}`}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel>Server Status</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="p-4 rounded-lg bg-card space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Status</span>
                {getStatusBadge()}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">RAM</span>
                <span className="text-xs font-medium" data-testid="text-ram-usage">
                  {status ? `${status.players} / ${status.maxPlayers}` : '0 / 20'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Players</span>
                <span className="text-xs font-medium" data-testid="text-player-count">
                  {status ? `${status.players} / ${status.maxPlayers}` : '0 / 20'}
                </span>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <HardDrive className="w-3 h-3" />
          <span>36.3 MB / 10.12 GB</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
