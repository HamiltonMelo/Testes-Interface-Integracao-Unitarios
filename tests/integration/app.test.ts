import request from "supertest";
import app from "../../src/app";

describe("Testes de Integração", () => {

test("GET /soma deve retornar resultado correto", async () => {
    const response = await request(app)
    .get("/soma?a=2&b=3");

    expect(response.status).toBe(200);
    expect(response.body.resultado).toBe(5);
});

});