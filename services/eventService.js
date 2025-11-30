const events = new Map();
let eventId = 1;

function nextEventId() {
  return eventId++;
}

function createEvent({ title, description, date, time, organizerId, participants }) {
  const id = String(nextEventId());
  const event = {
    id,
    title,
    description,
    date,
    time,
    organizerId,
    participants: participants || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  events.set(id, event);
  return event;
}

function getEvent(id) {
  return events.get(id) || null;
}

function getAllEvents() {
  return Array.from(events.values());
}

function updateEvent(id, data) {
  const event = events.get(id);
  if (!event) return null;
  Object.assign(event, data, { updatedAt: new Date().toISOString() });
  events.set(id, event);
  return event;
}

function deleteEvent(id) {
  return events.delete(id);
}

function registerParticipant(eventId, userId) {
  const event = events.get(eventId);
  if (!event) return null;

  if (!event.participants.includes(userId)) {
    event.participants.push(userId);
    event.updatedAt = new Date().toISOString();
  }

  return event;
}

module.exports = {
  createEvent,
  getEvent,
  getAllEvents,
  updateEvent,
  deleteEvent,
  registerParticipant
};
