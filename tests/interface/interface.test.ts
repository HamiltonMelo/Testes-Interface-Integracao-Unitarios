import request from "supertest";
import app from "../../src/app";

describe("Testes de Interface", () => {

  test("usuário deve receber resultado da soma", async () => {
    const response = await request(app)
      .get("/soma?a=10&b=5");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      resultado: 15
    });
  });

  test("teste simples", () => {
    expect(1 + 1).toBe(2);
  });

});