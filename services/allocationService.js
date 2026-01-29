const { v4: uuid } = require("uuid");
const { slots } = require("../data/store");

const PRIORITY_MAP = {
  EMERGENCY: 1,
  PAID: 2,
  FOLLOWUP: 3,
  ONLINE: 4,
  WALKIN: 5
};

function allocateToken(doctorId, hour, source) {
  const slotKey = `${doctorId}-${hour}`;
  const slot = slots[slotKey];

  if (!slot) return { error: "Slot not found" };

  const token = {
    tokenId: uuid(),
    source,
    priority: PRIORITY_MAP[source],
    status: "CONFIRMED"
  };

  // Slot has space
  if (slot.tokens.length < slot.capacity) {
    slot.tokens.push(token);
    return token;
  }

  // Find lowest priority token
  const lowest = slot.tokens.reduce((max, t) =>
    t.priority > max.priority ? t : max
  );

  // Preemption logic
  if (token.priority < lowest.priority) {
    slot.tokens = slot.tokens.filter(t => t.tokenId !== lowest.tokenId);
    lowest.status = "WAITLISTED";
    slot.waitlist.push(lowest);
    slot.tokens.push(token);
    return { token, preempted: lowest };
  }

  // Add to waitlist
  token.status = "WAITLISTED";
  slot.waitlist.push(token);
  return token;
}

function cancelToken(doctorId, hour, tokenId) {
  const slot = slots[`${doctorId}-${hour}`];
  if (!slot) return;

  slot.tokens = slot.tokens.filter(t => t.tokenId !== tokenId);

  if (slot.waitlist.length > 0) {
    slot.waitlist.sort((a, b) => a.priority - b.priority);
    const next = slot.waitlist.shift();
    next.status = "CONFIRMED";
    slot.tokens.push(next);
  }
}

module.exports = { allocateToken, cancelToken };
