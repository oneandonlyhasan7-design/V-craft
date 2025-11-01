import { ServerConsole } from '../ServerConsole';
import type { ConsoleLog } from '@shared/schema';

export default function ServerConsoleExample() {
  const mockLogs: ConsoleLog[] = [
    { id: '1', timestamp: '17:22:10', message: 'Starting Minecraft server...', type: 'info' },
    { id: '2', timestamp: '17:22:11', message: 'Loading properties', type: 'info' },
    { id: '3', timestamp: '17:22:12', message: 'Preparing level "world"', type: 'info' },
    { id: '4', timestamp: '17:22:15', message: 'Done (2.934s)! For help, type "help"', type: 'success' },
    { id: '5', timestamp: '17:22:16', message: 'Server started on port 25726', type: 'success' },
  ];

  return (
    <div className="h-96">
      <ServerConsole logs={mockLogs} />
    </div>
  );
}
