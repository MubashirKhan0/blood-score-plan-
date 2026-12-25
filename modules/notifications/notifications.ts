export type NotificationChannel = "in_app"|"email"|"sms"|"whatsapp";

export function isSupportedChannel(channel: string): channel is NotificationChannel {
  return ["in_app","email","sms","whatsapp"].includes(channel);
}

export function buildEmergencyNotification(reference: string, action: "requested"|"assigned"|"updated") {
  const subjects = {
    requested:"Emergency blood request received",
    assigned:"A blood request has been assigned",
    updated:"Blood request status updated",
  };
  return { title: subjects[action], body: `${subjects[action]}: ${reference}.` };
}
