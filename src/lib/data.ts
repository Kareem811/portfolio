import dbData from "../../data/db.json";
import type { PortfolioData } from "./types";

/**
 * Single source of truth for the public site.
 *
 * The data lives in `data/db.json` (the same file the local json-server and the
 * dashboard write to). At build time we import it directly, so the deployed
 * public site is always rendered from whatever is committed in db.json.
 *
 * Workflow: edit locally via the dashboard (npm run studio) -> db.json updates
 * -> commit & push -> the public site rebuilds with the new content.
 */
export function getData(): PortfolioData {
  return dbData as unknown as PortfolioData;
}
