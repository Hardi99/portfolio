"use client";

import { parseAsStringLiteral, useQueryState } from "nuqs";

import { involvements, type TechEvent } from "@/content/types";
import type { Involvement } from "@/content/types";

import { EventGallery } from "./event-gallery";

const roles = ["all", ...involvements] as const;

export function EventsExplorer({
  events,
  counts,
}: {
  events: TechEvent[];
  counts: Record<Involvement | "all", number>;
}) {
  const [role, setRole] = useQueryState("role", parseAsStringLiteral(roles).withDefault("all"));
  return (
    <EventGallery events={events} filter={role} onFilterChange={(f) => void setRole(f)} counts={counts} />
  );
}
