import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, HardDrive } from "lucide-react";

export default function DatabasesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Databases</h1>
        <p className="text-muted-foreground mt-1">
          Manage server databases and data storage
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Databases</CardTitle>
            <div className="p-2 rounded-md bg-blue-400/10">
              <Database className="w-4 h-4 text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-db-count">0</div>
            <p className="text-xs text-muted-foreground">active databases</p>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <div className="p-2 rounded-md bg-purple-400/10">
              <HardDrive className="w-4 h-4 text-purple-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-storage">0 MB</div>
            <p className="text-xs text-muted-foreground">database storage</p>
          </CardContent>
        </Card>
      </div>

      <Card className="backdrop-blur-md">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Database className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
          <p className="text-sm text-muted-foreground text-center">
            No databases configured
          </p>
          <p className="text-xs text-muted-foreground text-center mt-1">
            Database functionality will be available in the full version
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
