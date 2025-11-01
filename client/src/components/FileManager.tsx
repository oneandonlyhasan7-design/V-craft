import { useState, useEffect } from "react";
import { 
  Folder, 
  File, 
  ChevronRight, 
  ChevronDown, 
  Upload,
  Download,
  Trash2,
  Edit,
  Plus,
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { getSocket } from "@/lib/socket";
import { useToast } from "@/hooks/use-toast";
import type { FileItem } from "@shared/schema";

export function FileManager() {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['/']));
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const socket = getSocket();

  const { data: files = [], refetch } = useQuery<FileItem[]>({
    queryKey: ['/api/files'],
  });

  useEffect(() => {
    socket.on("files:updated", () => {
      refetch();
    });

    return () => {
      socket.off("files:updated");
    };
  }, [socket, refetch]);

  const toggleFolder = (path: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const handleFileSelect = (file: FileItem) => {
    setSelectedFile(file);
  };

  const handleDelete = async (file: FileItem, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await apiRequest('DELETE', '/api/files', { path: file.path });
      
      toast({
        title: "Success",
        description: `Deleted ${file.name}`,
      });
      
      if (selectedFile?.path === file.path) {
        setSelectedFile(null);
      }
      
      queryClient.invalidateQueries({ queryKey: ['/api/files'] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete file",
        variant: "destructive",
      });
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const formData = new FormData();
      formData.append('file', e.target.files[0]);
      formData.append('path', '/');

      try {
        const response = await fetch('/api/files/upload', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) throw new Error('Upload failed');

        toast({
          title: "Success",
          description: `Uploaded ${e.target.files[0].name}`,
        });
        
        queryClient.invalidateQueries({ queryKey: ['/api/files'] });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to upload file",
          variant: "destructive",
        });
      }
    }
  };

  const renderFileTree = (items: FileItem[], parentPath: string = '', level: number = 0) => {
    return items
      .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .map((item) => {
        const isExpanded = expandedFolders.has(item.path);
        const isSelected = selectedFile?.path === item.path;
        
        return (
          <div key={item.path}>
            <div
              className={`flex items-center gap-2 px-2 py-1.5 rounded-md hover-elevate active-elevate-2 cursor-pointer ${
                isSelected ? 'bg-accent' : ''
              }`}
              style={{ paddingLeft: `${level * 1 + 0.5}rem` }}
              onClick={() => item.type === 'directory' ? toggleFolder(item.path) : handleFileSelect(item)}
              data-testid={`file-item-${item.name}`}
            >
              {item.type === 'directory' ? (
                <>
                  {isExpanded ? (
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-muted-foreground" />
                  )}
                  <Folder className="w-4 h-4 text-blue-400" />
                </>
              ) : (
                <>
                  <div className="w-3" />
                  <File className="w-4 h-4 text-muted-foreground" />
                </>
              )}
              <span className="flex-1 text-sm truncate">{item.name}</span>
              {item.type === 'file' && item.size && (
                <span className="text-xs text-muted-foreground">
                  {(item.size / 1024).toFixed(1)} KB
                </span>
              )}
            </div>
          </div>
        );
      });
  };

  return (
    <div className="flex flex-col h-full rounded-xl border border-border bg-card backdrop-blur-md">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-card-border">
        <Folder className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold">File Manager</h2>
        <div className="flex gap-1 ml-auto">
          <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-new-folder">
            <Plus className="w-4 h-4" />
          </Button>
          <label>
            <input
              type="file"
              multiple
              onChange={handleUpload}
              className="hidden"
              data-testid="input-file-upload"
            />
            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
              <span>
                <Upload className="w-4 h-4" />
              </span>
            </Button>
          </label>
        </div>
      </div>

      <div className="px-4 py-3 border-b border-card-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search files..."
            className="pl-9 h-9"
            data-testid="input-file-search"
          />
        </div>
      </div>

      <ScrollArea className="flex-1 p-2">
        {renderFileTree(files)}
      </ScrollArea>

      {selectedFile && (
        <div className="px-4 py-3 border-t border-card-border">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground flex-1 truncate">
              {selectedFile.name}
            </span>
            <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-edit-file">
              <Edit className="w-3 h-3" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-download-file">
              <Download className="w-3 h-3" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8" 
              onClick={(e) => handleDelete(selectedFile, e)}
              data-testid="button-delete-file"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
