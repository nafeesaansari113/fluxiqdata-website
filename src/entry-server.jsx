/* Server build entry: exports are consumed by the prerender script, not Fast Refresh. */
/* eslint-disable react/only-export-components */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
export { routes, pageMeta, SITE } from "./data/site";
export { structuredData } from "./data/metadata";
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}
