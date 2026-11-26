import { createD1Store } from "../lib/store-d1.js";
import site from "../../server/lib/site.js";

export async function onRequestGet(context) {
  const store = createD1Store(context.env);
  return site.handleSiteGet(store);
}
