import * as readline from 'readline';
import Mensagens from './mensagem';
import Soma from './calculos/somar';
import Subtracao from './calculos/subtrair';
import Multiplicacao from './calculos/multiplicar';
import Divisao from './calculos/divisao';
import Potenciacao from './calculos/potenciacao';
import Radiciacao from './calculos/radiciacao';

class CalculadoraCLI {
    private rl: readline.Interface;
    private mensagens: Mensagens;

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        this.mensagens = new Mensagens();
    }

    public iniciar(): void {
        this.mensagens.bemVindo();
        this.perguntar();
    }

    private perguntar(): void {
        this.rl.question('\nDigite os números e a operação: ', (valor) => {
            if (valor.toLowerCase() === 'sair') {
                this.mensagens.despedida();
                this.rl.close();
                return;
            }

            try {
                this.processarEntrada(valor);
            } catch (error) {
                if (error instanceof Error) {
                    console.log(`Erro: ${error.message}`);
                } else {
                    console.log(`Erro: ${String(error)}`);
                }
            }

            this.perguntar();
        });
    }

    private processarEntrada(entrada: string): void {
        const instrucoes = entrada.split(' ');
        
        if (instrucoes.length < 3 && instrucoes[instrucoes.length - 1] !== 'Bhaskara') {
            throw new Error("Formato inválido. Use: numero1 numero2 operacao");
        }

        const operacao = instrucoes[instrucoes.length - 1];
        const numeros = instrucoes.slice(0, -1).map(Number);

        let resultado: number | number[];
        let calculo: any;

        switch (operacao.toLowerCase()) {
            case 'somar':
                calculo = new Soma(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'subtrair':
                calculo = new Subtracao(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'multiplicar':
                calculo = new Multiplicacao(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'dividir':
                calculo = new Divisao(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'potencia':
                calculo = new Potenciacao(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            case 'raiz':
                calculo = new Radiciacao(numeros[0], numeros[1]);
                resultado = calculo.calcular(numeros[0], numeros[1]);
                break;
            default:
                throw new Error("Operação não reconhecida");
        }

        console.log(`Resultado: ${Array.isArray(resultado) ? resultado.join(', ') : resultado}`);
    }
}

// Iniciar a calculadora
const calculadora = new CalculadoraCLI();
calculadora.iniciar();