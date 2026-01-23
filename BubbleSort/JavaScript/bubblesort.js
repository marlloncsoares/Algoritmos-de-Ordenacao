/**
 * Método realiza a ordenação de forma crescente (menor para maior) 
 * de um vetor de valores númericos.
 */
function bubbleSort(args = []) {
    let swapped;
    const len = args.length;
    for (let i = 0; i < len - 1; i++) {
        swapped = false;
        for (let j = 0; j < len - i - 1; j++) {
            if (args[j] > args[j + 1]) {
                const aux = args[j];
                args[j] = args[j + 1];
                args[j + 1] = aux;
                swapped = true;
            }
        }
        if (!swapped) {
            break;
        }
    }
    return args;
}

if (typeof require !== 'undefined' && require.main === module) {
    let numbers = [5, 1, 0, 2, -2, 50];
    console.log(numbers);
    numbers = bubbleSort(numbers);
    console.log(numbers);
}

if (typeof module !== 'undefined') {
    module.exports = bubbleSort;
}
