export default class Mensagens {
    public bemVindo(): void {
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
    }

    public despedida(): void {
        console.log("Até logo! 👋");
    }
}