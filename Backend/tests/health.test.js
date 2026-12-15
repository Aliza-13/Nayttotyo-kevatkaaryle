const request = require("supertest");
const app = require("../src/app");

describe("Health Check API", () => {
  test("should return the backend status", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("OK");
    expect(response.body.message).toBe("Backend is working correctly");
    expect(response.body.timestamp).toBeDefined();
    expect(response.body.uptime).toEqual(expect.any(Number));
  });
});