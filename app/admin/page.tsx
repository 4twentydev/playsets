import { AdminShell } from "@/components/admin-shell";
import { EmptyState } from "@/components/empty-state";
import { Card } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <AdminShell title="Overview">
      <div className="grid gap-4 md:grid-cols-3">
        {["New leads", "Open quotes", "Completed jobs"].map((label) => (
          <Card key={label} className="p-6">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-3 text-4xl font-semibold">0</p>
          </Card>
        ))}
      </div>
      <div className="mt-6">
        <EmptyState
          title="Admin data is ready for wiring"
          description="Connect Neon and submit quote requests to populate the dashboard."
        />
      </div>
    </AdminShell>
  );
}
