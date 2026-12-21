"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Christmas decorations show from 1 December to 6 January, then disappear by themselves.
export function isFestiveSeason(date = new Date()) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

// AfterLife covers transport of the deceased: those pages stay undecorated.
const isSolemnPath = (pathname) => /afterlife/i.test(pathname || "");

// Pages are prerendered, so the date is only read in the browser. Reading it during render
// would freeze the build date into the HTML.
export function useFestive() {
  const pathname = usePathname();
  const [inSeason, setInSeason] = useState(false);
  useEffect(() => setInSeason(isFestiveSeason()), []);
  return inSeason && !isSolemnPath(pathname);
}
