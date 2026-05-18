import { AdminShell } from "@/components/admin-shell";
import { Card } from "@/components/ui/card";

const settings = [
  ["DATABASE_URL", "Required for storing quote leads in Neon Postgres."],
  ["RESEND_API_KEY", "Required for email notifications."],
  ["QUOTE_NOTIFICATION_EMAIL", "Destination inbox for new quote alerts."],
  ["QUOTE_FROM_EMAIL", "Verified sender used by Resend."],
  ["ADMIN_PASSWORD", "Placeholder for future admin protection."],
];

export default function SettingsPage() {
  return (
    <AdminShell title="Settings">
      <Card className="overflow-hidden">
        <div className="divide-y divide-border">
          {settings.map(([key, description]) => (
            <div key={key} className="grid gap-2 p-5 md:grid-cols-[240px_1fr]">
              <code className="font-mono text-sm text-primary">{key}</code>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </Card>
    </AdminShell>
  );
}
