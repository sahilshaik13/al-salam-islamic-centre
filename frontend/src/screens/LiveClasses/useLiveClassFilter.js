import { useState, useMemo } from "react";
import {
  LIVE_CLASS_FILTERS,
  getHeroLiveClass,
  getListedLiveClasses,
} from "@/data/mockData";

export function useLiveClassFilter(initial = "all") {
  const [filter, setFilter] = useState(initial);

  const hero = useMemo(() => getHeroLiveClass(filter), [filter]);
  const listed = useMemo(() => getListedLiveClasses(filter), [filter]);
  const activeFilter = LIVE_CLASS_FILTERS.find((f) => f.key === filter);

  return {
    filter,
    setFilter,
    filters: LIVE_CLASS_FILTERS,
    hero,
    listed,
    activeFilter,
    isEmpty: !hero && listed.length === 0,
  };
}
