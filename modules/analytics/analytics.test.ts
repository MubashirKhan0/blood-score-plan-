import { describe, expect, it } from "vitest";
import { aggregateRequests } from "./analytics";

describe("analytics aggregates",()=>{
 it("returns aggregate counts and fulfillment rate",()=>{
  expect(aggregateRequests([
   {status:"fulfilled",strategy:"stock",createdAt:"2026-01-01"},
   {status:"escalated",strategy:"escalate",createdAt:"2026-01-02"},
  ])).toMatchObject({total:2,fulfilled:1,fulfillmentRate:50,strategies:{stock:1,escalate:1}});
 });
 it("handles no records",()=>{
  expect(aggregateRequests([]).fulfillmentRate).toBe(0);
 });
});
