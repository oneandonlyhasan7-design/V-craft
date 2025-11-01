import { useState, useRef, useEffect } from "react";
import { Send, Terminal as TerminalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import type { ConsoleLog } from "@shared/schema";

interface ServerConsoleProps {
  logs?: ConsoleLog[];
  onCommand?: (command: string) => void;
}

export function ServerConsole({ logs: propLogs, onCommand }: ServerConsoleProps) {
  const [command, setCommand] = useState("");
  const [logs, setLogs] = useState<ConsoleLog[]>(propLogs || []);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    const newLog: ConsoleLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString(),
      message: `> ${command}`,
      type: 'info'
    };

    setLogs(prev => [...prev, newLog]);
    
    if (onCommand) {
      onCommand(command);
    } else {
      console.log('Command executed:', command);
      setTimeout(() => {
        setLogs(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          timestamp: new Date().toLocaleTimeString(),
          message: `Command processed: ${command}`,
          type: 'success'
        }]);
      }, 100);
    }
    
    setCommand("");
  };

  const getLogColor = (type: ConsoleLog['type']) => {
    switch (type) {
      case 'error': return 'text-red-400';
      case 'warn': return 'text-yellow-400';
      case 'success': return 'text-green-400';
      default: return 'text-foreground';
    }
  };

  return (
    <div className="flex flex-col h-full rounded-xl border border-border bg-card backdrop-blur-md">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-card-border">
        <TerminalIcon className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold">Server Console</h2>
        <Badge variant="secondary" className="ml-auto" data-testid="badge-console-status">
          Active
        </Badge>
      </div>
      
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-1 font-mono text-xs" data-testid="console-output">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-2">
              <span className="text-muted-foreground opacity-70">[{log.timestamp}]</span>
              <span className={getLogColor(log.type)}>{log.message}</span>
            </div>
          ))}
        </div>
      </ScrollArea>

      <form onSubmit={handleSubmit} className="p-4 border-t border-card-border">
        <div className="flex gap-2">
          <Input
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="Enter server command (e.g., start, stop, op player)"
            className="flex-1 font-mono text-sm"
            data-testid="input-console-command"
          />
          <Button type="submit" size="icon" data-testid="button-send-command">
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Supported: start, stop, restart, op &lt;player&gt;, deop &lt;player&gt;, kick &lt;player&gt;
        </p>
      </form>
    </div>
  );
}
