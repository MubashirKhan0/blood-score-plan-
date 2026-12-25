import { describe, expect, it } from "vitest";

function rankDonors(donors:Array<{reliability:number;distanceKm:number;eligible:boolean;available:boolean;verified:boolean}>) {
  return donors.filter(d=>d.eligible&&d.available&&d.verified)
    .map(d=>({...d,score:d.reliability*0.6+(100-Math.min(d.distanceKm*2,100))*0.4}))
    .sort((a,b)=>b.score-a.score);
}

describe("donor ranking",()=>{
 it("excludes unavailable, unverified or ineligible donors",()=>{
  expect(rankDonors([
   {reliability:90,distanceKm:2,eligible:false,available:true,verified:true},
   {reliability:90,distanceKm:2,eligible:true,available:false,verified:true},
   {reliability:90,distanceKm:2,eligible:true,available:true,verified:false},
  ])).toHaveLength(0);
 });
 it("ranks eligible donors by transparent score",()=>{
  const ranked=rankDonors([
   {reliability:70,distanceKm:20,eligible:true,available:true,verified:true},
   {reliability:95,distanceKm:5,eligible:true,available:true,verified:true},
  ]);
  expect(ranked[0]?.reliability).toBe(95);
 });
});
