import { SITE_URL } from "@/lib/site";
import { STANDBY_APP_ENABLED } from "@/lib/standby-app";

const routes = [
  { path: "/", priority: 1.0 },
  { path: "/AboutUs", priority: 0.8 },
  { path: "/ServiceEr", priority: 0.9 },
  { path: "/ServiceAgt", priority: 0.9 },
  { path: "/ServiceAmb", priority: 0.9 },
  { path: "/ServiceUg", priority: 0.9 },
  { path: "/ServiceAfterLife", priority: 0.7 },
  { path: "/Impact", priority: 0.6 },
  // The standby funnel moved to the separate standby app; only list it while it is still served here.
  ...(STANDBY_APP_ENABLED ? [] : [{ path: "/StandBy", priority: 0.8 }]),
  { path: "/AmbulanceTp", priority: 0.7 },
  { path: "/AfterLife", priority: 0.6 },
  { path: "/ems-week", priority: 0.5 },
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
