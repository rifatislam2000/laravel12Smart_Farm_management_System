import { useEffect } from "react";
import { usePage } from "@inertiajs/react";
import { site } from "@admin/lib/site";

/** Keeps the document title in sync with the current Inertia URL. */
export function PageMeta() {
  const { url } = usePage();

  useEffect(() => {
    const section = url.split("?")[0].split("/").filter(Boolean).at(-1);
    const title = section ? section.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "Home";
    document.title = `${title} | ${site.title}`;
  }, [url]);

  return null;
}
