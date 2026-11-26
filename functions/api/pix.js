import { onRequestPost as pix } from "../../server/lib/pix.js";
import * as d1 from "../lib/store-d1.js";

export const onRequestPost = (ctx) => pix({ ...ctx, env: { ...ctx.env, STORE: d1 } });
