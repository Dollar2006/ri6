"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Mensagens = /** @class */ (function () {
    function Mensagens() {
    }
    Mensagens.prototype.bemVindo = function () {
        console.log("=== Calculadora CLI ===");
        console.log("Operações disponíveis:");
        console.log("- Somar");
        console.log("- Subtrair");
        console.log("- Multiplicar");
        console.log("- Dividir");
        console.log("- Potencia");
        console.log("- Raiz");
        console.log("- Bhaskara");
        console.log("- Sair");
        console.log("\nExemplo: 10 5 Somar");
        console.log("Para Bhaskara: 1 -5 6 Bhaskara");
    };
    Mensagens.prototype.despedida = function () {
        console.log("Até logo! 👋");
    };
    return Mensagens;
}());
exports.default = Mensagens;
