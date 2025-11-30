const request = require('supertest');
const app = require('../app');  // Your app.js must export the app

let organizerToken = "";
let attendeeToken = "";
let createdEventId = "";

// test organizer registration
describe("User Authentication", () => {

  test("Register organizer", async () => {
    const res = await request(app)
      .post("/register")
      .send({
        name: "Organizer User",
        email: "org@example.com",
        password: "secret123",
        role: "organizer"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    organizerToken = res.body.token;
  });

  test("Register attendee", async () => {
    const res = await request(app)
      .post("/register")
      .send({
        name: "Attendee User",
        email: "att@example.com",
        password: "secret123",
        role: "attendee"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    attendeeToken = res.body.token;
  });

  test("Login organizer", async () => {
    const res = await request(app)
      .post("/login")
      .send({
        email: "org@example.com",
        password: "secret123"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});


// EVENTS CRUD
describe("Event CRUD Operations", () => {

  test("Organizer creates an event", async () => {
    const res = await request(app)
      .post("/events")
      .set("Authorization", `Bearer ${organizerToken}`)
      .send({
        title: "Test Event",
        description: "This is a test event",
        date: "2025-12-10",
        time: "18:00"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.event).toBeDefined();
    createdEventId = res.body.event.id;
  });

  test("Get all events", async () => {
    const res = await request(app)
      .get("/events")
      .set("Authorization", `Bearer ${organizerToken}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.events)).toBe(true);
  });

  test("Update event", async () => {
    const res = await request(app)
      .put(`/events/${createdEventId}`)
      .set("Authorization", `Bearer ${organizerToken}`)
      .send({
        title: "Updated Test Event"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.event.title).toBe("Updated Test Event");
  });

  test("Attendee registers for event", async () => {
    const res = await request(app)
      .post(`/events/${createdEventId}/register`)
      .set("Authorization", `Bearer ${attendeeToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Registered successfully");
  });

  test("Delete event", async () => {
    const res = await request(app)
      .delete(`/events/${createdEventId}`)
      .set("Authorization", `Bearer ${organizerToken}`);

    expect(res.statusCode).toBe(200);
  });

});
