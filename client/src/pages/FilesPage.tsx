import { FileManager } from "@/components/FileManager";
import type { FileItem } from "@shared/schema";

export default function FilesPage() {
  const mockFiles: FileItem[] = [
    { name: 'cache', path: '/cache', type: 'directory' },
    { name: 'logs', path: '/logs', type: 'directory' },
    { name: 'players', path: '/players', type: 'directory' },
    { name: 'plugins', path: '/plugins', type: 'directory' },
    { name: 'world', path: '/world', type: 'directory' },
    { name: 'banned-ips.json', path: '/banned-ips.json', type: 'file', size: 2048, modified: '2 hours ago' },
    { name: 'banned-players.json', path: '/banned-players.json', type: 'file', size: 2048, modified: '5 minutes ago' },
    { name: 'eula.txt', path: '/eula.txt', type: 'file', size: 158, modified: 'about 23 hours ago' },
    { name: 'ops.txt', path: '/ops.txt', type: 'file', size: 2048, modified: 'about 23 hours ago' },
    { name: 'server.jar', path: '/server.jar', type: 'file', size: 27590656, modified: 'about 23 hours ago' },
    { name: 'server.properties', path: '/server.properties', type: 'file', size: 577, modified: '6 minutes ago' },
    { name: 'whitelist.json', path: '/whitelist.json', type: 'file', size: 0, modified: 'about 23 hours ago' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">File Manager</h1>
        <p className="text-muted-foreground mt-1">
          Browse, upload, edit, and delete server files
        </p>
      </div>

      <div className="h-[calc(100vh-200px)]">
        <FileManager files={mockFiles} />
      </div>
    </div>
  );
}
