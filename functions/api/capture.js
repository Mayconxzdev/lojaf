import { onRequestPost as capture } from "../../server/lib/capture.js";
import * as d1 from "../lib/store-d1.js";

export const onRequestPost = (ctx) => capture({ ...ctx, env: { ...ctx.env, STORE: d1 } });