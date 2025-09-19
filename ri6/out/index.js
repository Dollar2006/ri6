"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = __importStar(require("readline"));
var mensagem_1 = __importDefault(require("./mensagem"));
var somar_1 = __importDefault(require("./calculos/somar"));
var subtrair_1 = __importDefault(require("./calculos/subtrair"));
var multiplicar_1 = __importDefault(require("./calculos/multiplicar"));
var divisao_1 = __importDefault(require("./calculos/divisao"));
var potenciacao_1 = __importDefault(require("./calculos/potenciacao"));
var radiciacao_1 = __importDefault(require("./calculos/radiciacao"));
var CalculadoraCLI = /** @class */ (function () {
    function CalculadoraCLI() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        this.mensagens = new mensagem_1.default();
    }
    CalculadoraCLI.prototype.iniciar = function () {
        this.mensagens.bemVindo();
        this.perguntar();
    };
    CalculadoraCLI.prototype.perguntar = function () {
        var _this = this;
        this.rl.question('\nDigite os números e a operação: ', function (valor) {
            if (valor.toLowerCase() === 'sair') {
                _this.mensagens.despedida();
                _this.rl.close();
                return;
            }
            try {
                _this.processarEntrada(valor);
            }
            catch (error) {
                if (error instanceof Error) {
                    console.log("Erro: ".concat(error.message));
                }
                else {
                    console.log("Erro: ".concat(String(error)));
                }
            }
            _this.perguntar();
        });
    };
    CalculadoraCLI.prototype.processarEntrada = function (entrada) {
        var instrucoes = entrada.split(' ');
        if (instrucoes.length < 3 && instrucoes[instrucoes.length - 1] !== 'Bhaskara') {
            throw new Error("Formato inválido. Use: numero1 numero2 operacao");
        }
        var operacao = instrucoes[instrucoes.length - 1];
        var numeros = instrucoes.slice(0, -1).map(Number);
        var resultado;
        var calculo;
        switch (operacao.toLowerCase()) {
            case 'somar':
                calculo = new somar_1.default(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'subtrair':
                calculo = new subtrair_1.default(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'multiplicar':
                calculo = new multiplicar_1.default(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'dividir':
                calculo = new divisao_1.default(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'potencia':
                calculo = new potenciacao_1.default(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'raiz':
                calculo = new radiciacao_1.default(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            default:
                throw new Error("Operação não reconhecida");
        }
        console.log("Resultado: ".concat(Array.isArray(resultado) ? resultado.join(', ') : resultado));
    };
    return CalculadoraCLI;
}());
// Iniciar a calculadora
var calculadora = new CalculadoraCLI();
calculadora.iniciar();
