import { FileManager } from "@/components/FileManager";

export default function FilesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">File Manager</h1>
        <p className="text-muted-foreground mt-1">
          Browse, upload, edit, and delete server files
        </p>
      </div>

      <div className="h-[calc(100vh-200px)]">
        <FileManager />
      </div>
    </div>
  );
}
