"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";

type Lead = {
  id: string;
  type: "creator" | "brand";
  payload: Record<string, string>;
  whatsapp_status: string;
  created_at: string;
};

const fieldLabels: Record<string, string> = {
  fullName: "Full name",
  whatsappNumber: "WhatsApp number",
  socialHandle: "Instagram/YouTube handle",
  niche: "Niche/category",
  followerRange: "Follower range",
  location: "Country and city",
  planInterest: "Plan interest",
  message: "Short message",
  brandName: "Brand name",
  contactPerson: "Contact person",
  businessEmail: "Business email",
  websiteInstagram: "Website/Instagram",
  monthlyBudget: "Monthly marketing budget",
  campaignGoal: "Campaign goal",
};

export function AdminLeadTable() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState<"all" | "creator" | "brand">("all");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/leads")
      .then(async (response) => {
        const result = (await response.json()) as { leads?: Lead[]; error?: string };
        if (!response.ok) throw new Error(result.error || "Unable to load leads.");
        if (active) setLeads(result.leads ?? []);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load leads.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredLeads = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return leads.filter((lead) => {
      if (filter !== "all" && lead.type !== filter) return false;
      if (!needle) return true;
      return Object.values(lead.payload).some((value) =>
        String(value).toLowerCase().includes(needle),
      );
    });
  }, [filter, leads, search]);

  async function copyPhone(id: string, phone: string) {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(id);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setError("Your browser could not copy the phone number.");
    }
  }

  async function signOut() {
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) {
        setError("Unable to sign out. Please try again.");
        return;
      }
      window.location.reload();
    } catch {
      setError("Unable to sign out. Please try again.");
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mt-2 text-muted">Review and follow up on creator and brand inquiries.</p>
        </div>
        <Button type="button" variant="secondary" onClick={signOut}>Sign out</Button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <label className="text-label text-muted">
          Search leads
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, phone, email, or details"
            className="mt-1.5 h-11 w-full rounded-md border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-faint"
          />
        </label>
        <label className="text-label text-muted">
          Lead type
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value as typeof filter)}
            className="mt-1.5 h-11 w-full rounded-md border border-line-strong bg-surface px-3.5 text-sm text-ink"
          >
            <option value="all">All leads</option>
            <option value="creator">Creator</option>
            <option value="brand">Brand</option>
          </select>
        </label>
      </div>

      {error ? <p role="alert" className="mt-4 text-sm text-danger">{error}</p> : null}
      {loading ? (
        <p role="status" className="mt-8 text-sm text-muted">Loading leads…</p>
      ) : filteredLeads.length === 0 ? (
        <p className="mt-8 rounded-lg border border-line bg-surface/40 p-6 text-sm text-muted">
          No leads match this view.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-faint">
              <tr>
                <th scope="col" className="px-4 py-3">Type</th>
                <th scope="col" className="px-4 py-3">Name</th>
                <th scope="col" className="px-4 py-3">WhatsApp</th>
                <th scope="col" className="px-4 py-3">Received</th>
                <th scope="col" className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredLeads.map((lead) => {
                const name =
                  lead.type === "creator"
                    ? lead.payload.fullName
                    : lead.payload.brandName;
                const phone = lead.payload.whatsappNumber ?? "";
                const chatNumber = phone.replace(/\D/g, "");
                const isExpanded = expanded === lead.id;
                return (
                  <tr key={lead.id} className="align-top">
                    <td className="whitespace-nowrap px-4 py-4 capitalize text-muted">{lead.type}</td>
                    <td className="px-4 py-4 font-medium text-ink">{name || "—"}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          className="text-violet-soft underline underline-offset-2"
                          onClick={() => void copyPhone(lead.id, phone)}
                          aria-label={`Copy WhatsApp number for ${name || "lead"}`}
                        >
                          {copied === lead.id ? "Copied" : "Copy phone"}
                        </button>
                        {chatNumber ? (
                          <a
                            href={`https://wa.me/${chatNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-violet-soft underline underline-offset-2"
                          >
                            Chat
                          </a>
                        ) : null}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-muted">
                      {new Date(lead.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpanded(isExpanded ? null : lead.id)}
                        className="text-violet-soft underline underline-offset-2"
                      >
                        {isExpanded ? "Hide" : "View"}
                      </button>
                      {isExpanded ? (
                        <dl className="mt-3 min-w-56 space-y-2">
                          {Object.entries(lead.payload).map(([key, value]) => (
                            <div key={key}>
                              <dt className="text-xs text-faint">{fieldLabels[key] ?? key}</dt>
                              <dd className="break-words text-ink">{value || "—"}</dd>
                            </div>
                          ))}
                          <div>
                            <dt className="text-xs text-faint">WhatsApp delivery</dt>
                            <dd className="capitalize text-ink">{lead.whatsapp_status.replaceAll("_", " ")}</dd>
                          </div>
                        </dl>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
