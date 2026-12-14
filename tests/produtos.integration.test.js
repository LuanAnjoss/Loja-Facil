const { produtos } = require("../src/index");

test("A aplicação deve carregar os produtos", () => {
    expect(produtos.length).toBeGreaterThan(0);
    expect(produtos.some(p => p.nome === "Notebook")).toBe(true);
});