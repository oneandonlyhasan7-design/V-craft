import { FileManager } from '../FileManager';
import type { FileItem } from '@shared/schema';

export default function FileManagerExample() {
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
  ];

  return (
    <div className="h-96">
      <FileManager files={mockFiles} />
    </div>
  );
}
