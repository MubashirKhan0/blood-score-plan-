import { describe, expect, it } from "vitest";
import { isValidTransition } from "./timeline";

describe("request timeline",()=>{
 it("allows the defined sequential transitions",()=>{
  expect(isValidTransition("submitted","validated")).toBe(true);
  expect(isValidTransition("validated","analyzed")).toBe(true);
 });
 it("rejects skipped transitions",()=>{
  expect(isValidTransition("submitted","assigned")).toBe(false);
 });
 it("allows terminal escalation and cancellation",()=>{
  expect(isValidTransition("analyzed","escalated")).toBe(true);
  expect(isValidTransition("assigned","cancelled")).toBe(true);
 });
});
