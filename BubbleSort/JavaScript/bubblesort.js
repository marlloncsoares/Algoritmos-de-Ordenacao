/**
 * Método realiza a ordenação de forma crescente (menor para maior) 
 * de um vetor de valores númericos.
 */
function bubbleSort(args = []) {
    const n = args.length;
    for (let i = 0; i < n; i++) {
        let swapped = false;
        const limit = n - i - 1;
        for (let j = 0; j < limit; j++) {
            if (args[j] > args[j + 1]) {
                const aux = args[j];
                args[j] = args[j + 1];
                args[j + 1] = aux;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return args;
}

if (require.main === module) {
    let numbers = [5, 1, 0, 2, -2, 50];
    console.log(numbers);
    numbers = bubbleSort(numbers);
    console.log(numbers);
}

module.exports = { bubbleSort };
