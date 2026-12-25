export type TimelineStatus = "submitted"|"validated"|"analyzed"|"assigned"|"in_progress"|"fulfilled"|"cancelled"|"escalated";
export type TimelineEntry = { status:TimelineStatus; at:string; note:string };

export const timelineOrder: TimelineStatus[] = ["submitted","validated","analyzed","assigned","in_progress","fulfilled"];

export function isValidTransition(from: TimelineStatus, to: TimelineStatus) {
  if (to === "cancelled" || to === "escalated") return true;
  const fromIndex = timelineOrder.indexOf(from);
  const toIndex = timelineOrder.indexOf(to);
  return fromIndex >= 0 && toIndex === fromIndex + 1;
}
