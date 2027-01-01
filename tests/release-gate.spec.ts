import {test,expect} from "vitest";
import {releaseStatus} from "../lib/release-governance";
test("full V1 content, review and official-exam evidence gate",()=>{
 for(const metric of releaseStatus())expect.soft(metric.n,metric.name).toBeGreaterThanOrEqual(metric.t);
 // An automated metadata check does not replace actual source checking or a qualified review.
});
