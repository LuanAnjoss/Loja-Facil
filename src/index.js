
const http = require("http");

const produtos = [
    { nome: "Notebook", preco: 2500 },
    { nome: "Mouse", preco: 80 },
    { nome: "Teclado", preco: 150 }
];

let requisicoes = 0;
let erros = 0;

function log(level, action, message) {
    console.log(JSON.stringify({
        timestamp: new Date().toISOString(),
        level,
        action,
        message
    }));
}

function cadastrarProduto(nome, preco) {
    produtos.push({ nome, preco });
}

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    const server = http.createServer((req, res) => {
        const inicio = Date.now();
        requisicoes++;

        if (req.url === "/metrics") {
            res.writeHead(200, {
                "Content-Type": "text/plain; charset=utf-8"
            });

            res.end(
                `requisicoes_total ${requisicoes}\n` +
                `erros_total ${erros}\n`
            );

            log("info", "metrics", "Metricas consultadas");
            return;
        }

        try {
            res.writeHead(200, {
                "Content-Type": "application/json; charset=utf-8"
            });

            res.end(JSON.stringify({
                mensagem: "Loja Facil funcionando!",
                produtos
            }));

            log("info", "request", `Requisicao atendida em ${Date.now() - inicio} ms`);
        } catch (error) {
            erros++;
            log("error", "request", error.message);

            res.writeHead(500);
            res.end("Erro interno");
        }
    });

    server.listen(PORT, "0.0.0.0", () => {
        log("info", "server", `Loja Facil rodando na porta ${PORT}`);
    });
}

module.exports = { produtos, cadastrarProduto };
