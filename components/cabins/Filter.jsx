"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import FilterCabinsButton from "./FilterCabinsButton";

export default function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeFilter = searchParams.get("capacity") ?? "all";

  function handleFilter(filter) {
    const params = new URLSearchParams(searchParams);
    params.set("capacity", filter);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="grid w-full grid-cols-2 border border-primary-800 md:flex md:w-fit">
      <FilterCabinsButton
        filter="all"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        All cabins
      </FilterCabinsButton>
      <FilterCabinsButton
        filter="small"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2&mdash;3 guests
      </FilterCabinsButton>
      <FilterCabinsButton
        filter="medium"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        4&mdash;7 guests
      </FilterCabinsButton>
      <FilterCabinsButton
        filter="large"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        8&mdash;12 guests
      </FilterCabinsButton>
    </div>
  );
}
