import React from "react";
import { Accounts } from "./Account";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter/index.css";
const requested = new URLSearchParams(location.search).get("demo");
const id = import.meta.env.MODE === "pages" && !requested?.startsWith("paper-") && !["helix","forma","sonic","quantix","lumen"].includes(requested) ? null : requested;
if (location.search.includes("mini=1"))
  document.documentElement.classList.add("mini");
const Page = id ? React.lazy(() => import("./Demos"))
    : React.lazy(async () => {
        if(import.meta.env.MODE==="pages")return import("./Pages");
        window.studioConfig = await fetch("/api/config").then((r) => r.json());
        return import("./Studio");
      });
createRoot(document.querySelector("#root")).render(
  <React.Suspense fallback={null}>
    {id || import.meta.env.MODE==="pages" ? (
      <Page id={id} />
    ) : (
      <Accounts>
        <Page />
      </Accounts>
    )}
  </React.Suspense>,
);
