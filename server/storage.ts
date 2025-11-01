import { type User, type InsertUser, type ServerStatus, type ResourceStats, type Player, type FileItem, type ConsoleLog } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getServerStatus(): Promise<ServerStatus>;
  updateServerStatus(status: Partial<ServerStatus>): Promise<void>;
  
  getResourceStats(): Promise<ResourceStats>;
  updateResourceStats(stats: Partial<ResourceStats>): Promise<void>;
  
  getPlayers(): Promise<Player[]>;
  addPlayer(player: Omit<Player, 'id'>): Promise<Player>;
  removePlayer(id: string): Promise<void>;
  
  getFiles(path?: string): Promise<FileItem[]>;
  addFile(file: FileItem): Promise<void>;
  deleteFile(path: string): Promise<void>;
  
  getConsoleLogs(): Promise<ConsoleLog[]>;
  addConsoleLog(log: Omit<ConsoleLog, 'id'>): Promise<ConsoleLog>;
  clearConsoleLogs(): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private serverStatus: ServerStatus;
  private resourceStats: ResourceStats;
  private players: Map<string, Player>;
  private files: Map<string, FileItem>;
  private consoleLogs: ConsoleLog[];

  constructor() {
    this.users = new Map();
    this.serverStatus = {
      status: 'offline',
      players: 0,
      maxPlayers: 20,
      uptime: 0,
      version: '1.20.4',
      serverType: 'Paper'
    };
    this.resourceStats = {
      cpu: 0,
      ram: 0,
      disk: 0.36,
      network: 0
    };
    this.players = new Map();
    this.files = new Map();
    this.consoleLogs = [];
    
    this.initializeFiles();
  }

  private initializeFiles() {
    const defaultFiles: FileItem[] = [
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
    
    defaultFiles.forEach(file => this.files.set(file.path, file));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getServerStatus(): Promise<ServerStatus> {
    return { ...this.serverStatus };
  }

  async updateServerStatus(status: Partial<ServerStatus>): Promise<void> {
    this.serverStatus = { ...this.serverStatus, ...status };
  }

  async getResourceStats(): Promise<ResourceStats> {
    return { ...this.resourceStats };
  }

  async updateResourceStats(stats: Partial<ResourceStats>): Promise<void> {
    this.resourceStats = { ...this.resourceStats, ...stats };
  }

  async getPlayers(): Promise<Player[]> {
    return Array.from(this.players.values());
  }

  async addPlayer(player: Omit<Player, 'id'>): Promise<Player> {
    const id = randomUUID();
    const newPlayer: Player = { ...player, id };
    this.players.set(id, newPlayer);
    return newPlayer;
  }

  async removePlayer(id: string): Promise<void> {
    this.players.delete(id);
  }

  async getFiles(path?: string): Promise<FileItem[]> {
    const allFiles = Array.from(this.files.values());
    if (path) {
      return allFiles.filter(f => f.path.startsWith(path));
    }
    return allFiles.filter(f => !f.path.includes('/', 1));
  }

  async addFile(file: FileItem): Promise<void> {
    this.files.set(file.path, file);
  }

  async deleteFile(path: string): Promise<void> {
    const toDelete = Array.from(this.files.values()).filter(
      f => f.path === path || f.path.startsWith(path + '/')
    );
    toDelete.forEach(f => this.files.delete(f.path));
  }

  async getConsoleLogs(): Promise<ConsoleLog[]> {
    return [...this.consoleLogs];
  }

  async addConsoleLog(log: Omit<ConsoleLog, 'id'>): Promise<ConsoleLog> {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const newLog: ConsoleLog = { ...log, id };
    this.consoleLogs.push(newLog);
    if (this.consoleLogs.length > 1000) {
      this.consoleLogs = this.consoleLogs.slice(-1000);
    }
    return newLog;
  }

  async clearConsoleLogs(): Promise<void> {
    this.consoleLogs = [];
  }
}

export const storage = new MemStorage();
