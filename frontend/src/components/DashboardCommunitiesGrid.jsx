import React, { useMemo } from "react";
import DashboardCommunityCard from "@/components/DashboardCommunityCard";

/**
 * CSS grid placement only — no Framer Motion `layout` springs.
 * Those were the main dashboard jank source on free-tier / mid-range devices.
 */
export default function DashboardCommunitiesGrid({
  communities = [],
  expandedCommunityId,
  onToggle,
  variant = "desktop",
}) {
  const isMobile = variant === "mobile";
  const others = useMemo(
    () => communities.filter((c) => c.id !== expandedCommunityId),
    [communities, expandedCommunityId]
  );
  const othersCount = Math.max(others.length, 1);
  const isExpandedMode = Boolean(expandedCommunityId);

  if (!communities.length) {
    return null;
  }

  return (
    <div
      className={
        isMobile
          ? "grid grid-cols-2 gap-3 items-start"
          : isExpandedMode
            ? "grid grid-cols-1 md:grid-cols-3 gap-4 xl:gap-5 items-start"
            : "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-5 items-start"
      }
    >
      {communities.map((c, index) => {
        const isExpanded = c.id === expandedCommunityId;
        const otherIndex = others.findIndex((o) => o.id === c.id);

        let placement = {};
        let shellClass = "";

        if (isMobile) {
          if (isExpandedMode && isExpanded) {
            shellClass = "col-span-2";
            placement = { order: -1 };
          } else {
            placement = { order: index };
          }
        } else if (isExpandedMode) {
          if (isExpanded) {
            // Full width when stacked (default 1-col); 2×N panel from md up
            shellClass = "col-span-full md:col-span-2";
            placement = {
              gridRow: `1 / span ${othersCount}`,
            };
          } else {
            shellClass = "md:col-start-3";
            placement = {
              gridRow: otherIndex + 1,
            };
          }
        }

        return (
          <div
            key={c.id}
            className={shellClass || undefined}
            style={Object.keys(placement).length ? placement : undefined}
          >
            <DashboardCommunityCard
              community={c}
              expanded={isExpanded}
              onToggle={() => onToggle(c.id)}
              variant={variant}
            />
          </div>
        );
      })}
    </div>
  );
}
