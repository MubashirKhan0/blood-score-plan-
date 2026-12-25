export type RequestRecord = { status:string; strategy:string; createdAt:string };

export function aggregateRequests(records:RequestRecord[]) {
  const strategies:Record<string,number>={stock:0,donor:0,hybrid:0,escalate:0};
  for(const record of records){
    const key=record.strategy in strategies?record.strategy:"escalate";
    strategies[key]=(strategies[key]??0)+1;
  }
  const fulfilled=records.filter(r=>r.status==="fulfilled").length;
  return {
    total:records.length,
    fulfilled,
    fulfillmentRate:records.length?Math.round(fulfilled/records.length*1000)/10:0,
    strategies,
  };
}
