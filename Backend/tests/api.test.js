
const request = require("supertest");
const app = require("../src/app");

describe("Backend API Routes", () => {
  test("GET /api/food should return food data", async () => {
    const response = await request(app).get("/api/food");

    expect(response.status).toBe(200);
    expect(response.body.title).toBeDefined();
    expect(response.body.subtitle).toBeDefined();
    expect(response.body.ingredients).toEqual(expect.any(Array));
    expect(response.body.preparation).toEqual(expect.any(Array));
    expect(response.body.tip).toBeDefined();
  });

  test("GET /api/prices should return price data", async () => {
    const response = await request(app).get("/api/prices");

    expect(response.status).toBe(200);
    expect(response.body.currency).toBe("EUR");
    expect(response.body.offers).toEqual(expect.any(Array));
    expect(response.body.singleItems).toEqual(expect.any(Array));
    expect(response.body.paymentMethods).toEqual(expect.any(Array));

    response.body.offers.forEach((offer) => {
      expect(typeof offer.quantity).toBe("number");
      expect(typeof offer.price).toBe("number");
    });

    response.body.singleItems.forEach((item) => {
      expect(typeof item.quantity).toBe("number");
      expect(typeof item.price).toBe("number");
    });

    response.body.paymentMethods.forEach((method) => {
      expect(typeof method).toBe("string");
    });
  });

  test("GET /api/locations should return location data", async () => {
    const response = await request(app).get("/api/locations");

    expect(response.status).toBe(200);
    expect(response.body.locations).toEqual(expect.any(Array));

    response.body.locations.forEach((location) => {
      expect(typeof location.id).toBe("number");
      expect(typeof location.name).toBe("string");
    });
  });

  test("GET /api/sales/next should return next sale data", async () => {
    const response = await request(app).get("/api/sales/next");

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("date");
    expect(response.body).toHaveProperty("location");
    expect(response.body).toHaveProperty("startTime");
    expect(response.body).toHaveProperty("endTime");
  });

  test("GET /api/unknown should return 404", async () => {
    const response = await request(app).get("/api/unknown");

    expect(response.status).toBe(404);
    expect(response.body.status).toBe("error");
    expect(response.body.message).toBe("Route not found");
    expect(response.body.timestamp).toBeDefined();
  });

  test("POST /api/food should return 400 for invalid JSON", async () => {
    const response = await request(app)
      .post("/api/food")
      .set("Content-Type", "application/json")
      .send('{"invalid":');

    expect(response.status).toBe(400);
    expect(response.body.status).toBe("error");
    expect(response.body.message).toBe("Invalid request body");
    expect(response.body.timestamp).toBeDefined();
  });

  test("POST /api/food should return 413 for a request body that is too large", async () => {
    const response = await request(app)
      .post("/api/food")
      .send({ data: "a".repeat(110000) });

    expect(response.status).toBe(413);
    expect(response.body.status).toBe("error");
    expect(response.body.message).toBe("Request body is too large");
    expect(response.body.timestamp).toBeDefined();
  });

  test("GET / should return backend welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.text).toBe("Thai Spring Rolls Backend is running!");
  });
});
