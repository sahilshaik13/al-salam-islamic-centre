import { useCallback, useState } from "react";
import { dashboardCommunities } from "@/data/mockData";

const STORAGE_KEY = "mas_dashboard_expanded_community";

function readStoredCommunityId() {
  if (typeof window === "undefined") return null;
  const id = sessionStorage.getItem(STORAGE_KEY);
  if (!id) return null;
  return dashboardCommunities.some((c) => c.id === id) ? id : null;
}

function persistCommunityId(id) {
  if (typeof window === "undefined") return;
  if (id) sessionStorage.setItem(STORAGE_KEY, id);
  else sessionStorage.removeItem(STORAGE_KEY);
}

export function useDashboardCommunityExpand() {
  const [expandedCommunityId, setExpandedCommunityId] = useState(readStoredCommunityId);

  const toggleCommunity = useCallback((id) => {
    setExpandedCommunityId((current) => {
      const next = current === id ? null : id;
      persistCommunityId(next);
      return next;
    });
  }, []);

  return { expandedCommunityId, toggleCommunity };
}
