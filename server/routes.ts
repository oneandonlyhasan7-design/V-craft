import type { Express } from "express";
import { createServer, type Server } from "http";
import { Server as SocketIOServer, Socket } from "socket.io";
import { storage } from "./storage";
import multer from "multer";
import { spawn, type ChildProcess } from "child_process";
import * as si from "systeminformation";

const upload = multer({ dest: "uploads/" });
let serverProcess: ChildProcess | null = null;
let io: SocketIOServer;

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  io = new SocketIOServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket: Socket) => {
    console.log("Client connected:", socket.id);

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });

    socket.on("console:command", async (command: string) => {
      const timestamp = new Date().toLocaleTimeString();
      
      await storage.addConsoleLog({
        timestamp,
        message: `> ${command}`,
        type: 'info'
      });

      io.emit("console:update");

      if (command.startsWith('start')) {
        handleServerStart(command);
      } else if (command === 'stop') {
        handleServerStop();
      } else if (command === 'restart') {
        handleServerRestart();
      } else if (command.startsWith('op ')) {
        const playerName = command.substring(3).trim();
        await storage.addConsoleLog({
          timestamp: new Date().toLocaleTimeString(),
          message: `Made ${playerName} a server operator`,
          type: 'success'
        });
        io.emit("console:update");
      } else if (command.startsWith('deop ')) {
        const playerName = command.substring(5).trim();
        await storage.addConsoleLog({
          timestamp: new Date().toLocaleTimeString(),
          message: `Removed operator status from ${playerName}`,
          type: 'success'
        });
        io.emit("console:update");
      } else if (command.startsWith('kick ')) {
        const playerName = command.substring(5).trim();
        await storage.addConsoleLog({
          timestamp: new Date().toLocaleTimeString(),
          message: `Kicked ${playerName} from the server`,
          type: 'success'
        });
        io.emit("console:update");
      } else {
        await storage.addConsoleLog({
          timestamp: new Date().toLocaleTimeString(),
          message: `Command executed: ${command}`,
          type: 'success'
        });
        io.emit("console:update");
      }
    });
  });

  startMonitoring();

  app.get("/api/status", async (req, res) => {
    const status = await storage.getServerStatus();
    res.json(status);
  });

  app.get("/api/stats", async (req, res) => {
    const stats = await storage.getResourceStats();
    res.json(stats);
  });

  app.get("/api/console/logs", async (req, res) => {
    const logs = await storage.getConsoleLogs();
    res.json(logs);
  });

  app.get("/api/players", async (req, res) => {
    const players = await storage.getPlayers();
    res.json(players);
  });

  app.get("/api/files", async (req, res) => {
    const path = req.query.path as string | undefined;
    const files = await storage.getFiles(path);
    res.json(files);
  });

  app.post("/api/files/folder", async (req, res) => {
    try {
      const { path, name } = req.body;
      const folderPath = path ? `${path}/${name}` : `/${name}`;
      
      await storage.addFile({
        name,
        path: folderPath,
        type: 'directory'
      });

      io.emit("files:updated");
      res.json({ success: true, path: folderPath });
    } catch (error) {
      res.status(500).json({ error: "Failed to create folder" });
    }
  });

  app.post("/api/files/upload", upload.single("file"), async (req, res) => {
    try {
      const file = req.file as Express.Multer.File | undefined;
      
      if (!file) {
        return res.status(400).json({ error: "No file provided" });
      }

      const path = req.body.path || '/';
      const filePath = path === '/' ? `/${file.originalname}` : `${path}/${file.originalname}`;
      
      await storage.addFile({
        name: file.originalname,
        path: filePath,
        type: 'file',
        size: file.size,
        modified: 'just now'
      });

      io.emit("files:updated");
      res.json({ success: true, path: filePath });
    } catch (error) {
      res.status(500).json({ error: "Failed to upload file" });
    }
  });

  app.delete("/api/files", async (req, res) => {
    try {
      const { path } = req.body;
      
      if (!path) {
        return res.status(400).json({ error: "Path is required" });
      }

      await storage.deleteFile(path);
      io.emit("files:updated");
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete file" });
    }
  });

  app.post("/api/server/start", async (req, res) => {
    try {
      const { javaArgs } = req.body;
      handleServerStart(javaArgs || 'start');
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to start server" });
    }
  });

  app.post("/api/server/stop", async (req, res) => {
    try {
      handleServerStop();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to stop server" });
    }
  });

  app.post("/api/server/restart", async (req, res) => {
    try {
      handleServerRestart();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to restart server" });
    }
  });

  return httpServer;
}

async function handleServerStart(args: string) {
  await storage.updateServerStatus({ status: 'starting' });
  io.emit("status:update");

  await storage.addConsoleLog({
    timestamp: new Date().toLocaleTimeString(),
    message: 'Starting Minecraft server...',
    type: 'info'
  });

  setTimeout(async () => {
    await storage.addConsoleLog({
      timestamp: new Date().toLocaleTimeString(),
      message: 'Loading properties from server.properties',
      type: 'info'
    });

    setTimeout(async () => {
      await storage.addConsoleLog({
        timestamp: new Date().toLocaleTimeString(),
        message: 'Preparing level "world"',
        type: 'info'
      });

      setTimeout(async () => {
        await storage.updateServerStatus({ status: 'online' });
        await storage.addConsoleLog({
          timestamp: new Date().toLocaleTimeString(),
          message: 'Done! For help, type "help"',
          type: 'success'
        });
        io.emit("status:update");
        io.emit("console:update");
      }, 2000);
    }, 1000);
  }, 500);

  io.emit("console:update");
}

async function handleServerStop() {
  await storage.updateServerStatus({ status: 'stopping' });
  io.emit("status:update");

  await storage.addConsoleLog({
    timestamp: new Date().toLocaleTimeString(),
    message: 'Stopping server...',
    type: 'info'
  });

  setTimeout(async () => {
    await storage.updateServerStatus({ status: 'offline' });
    await storage.addConsoleLog({
      timestamp: new Date().toLocaleTimeString(),
      message: 'Server stopped',
      type: 'success'
    });
    io.emit("status:update");
    io.emit("console:update");
  }, 1500);

  io.emit("console:update");
}

async function handleServerRestart() {
  await handleServerStop();
  setTimeout(() => {
    handleServerStart('start');
  }, 2000);
}

async function startMonitoring() {
  setInterval(async () => {
    try {
      const cpuData = await si.currentLoad();
      const memData = await si.mem();
      const networkData = await si.networkStats();

      const cpuPercent = cpuData.currentLoad || 0;
      const ramPercent = ((memData.used / memData.total) * 100) || 0;
      const networkSpeed = networkData[0]?.rx_sec ? (networkData[0].rx_sec / 1024 / 1024) : 0;

      await storage.updateResourceStats({
        cpu: parseFloat(cpuPercent.toFixed(2)),
        ram: parseFloat(ramPercent.toFixed(2)),
        network: parseFloat(networkSpeed.toFixed(2))
      });

      io.emit("stats:update");
    } catch (error) {
      console.error("Monitoring error:", error);
    }
  }, 2000);
}
