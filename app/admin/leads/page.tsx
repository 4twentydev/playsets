import { desc } from "drizzle-orm";
import { AdminShell } from "@/components/admin-shell";
import { EmptyState } from "@/components/empty-state";
import { StatusBadge } from "@/components/status-badge";
import { Card } from "@/components/ui/card";
import { getDb } from "@/db";
import { type QuoteLead, quoteLeads } from "@/db/schema";

export default async function LeadsPage() {
  const leads = await getLeads();

  return (
    <AdminShell title="Leads">
      {leads.length === 0 ? (
        <EmptyState
          title="No quote leads yet"
          description="Submitted yard-fit quote requests will appear here after Neon is configured."
        />
      ) : (
        <div className="grid gap-4">
          {leads.map((lead) => (
            <Card key={lead.id} className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-semibold">{lead.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {lead.email} {lead.phone ? `· ${lead.phone}` : ""}
                  </p>
                </div>
                <StatusBadge status={lead.status} />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                {lead.city} · {lead.service} · {lead.yardType}
              </p>
              <p className="mt-3 text-sm leading-6">{lead.message}</p>
            </Card>
          ))}
        </div>
      )}
    </AdminShell>
  );
}

async function getLeads(): Promise<QuoteLead[]> {
  if (!process.env.DATABASE_URL) {
    return [];
  }

  try {
    return await getDb()
      .select()
      .from(quoteLeads)
      .orderBy(desc(quoteLeads.createdAt))
      .limit(50);
  } catch (error) {
    console.error(error);
    return [];
  }
}
