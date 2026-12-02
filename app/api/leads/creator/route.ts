import { type NextRequest } from "next/server";
import { submitLead } from "@/lib/leads/submit";

export async function POST(request: NextRequest) {
  return submitLead(request, "creator");
}
