import { dividir, soma } from "../../src/service";

describe("Testes Unitários", () => {

test("deve somar corretamente", () => {
    expect(soma(2, 3)).toBe(5);
});

test("deve dividir corretamente", () => {
    expect(dividir(10, 2)).toBe(5);
});

test("deve lançar erro ao dividir por zero", () => {
    expect(() => dividir(10, 0)).toThrow("Divisão por zero");
});

});