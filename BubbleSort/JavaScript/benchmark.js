const { performance } = require('perf_hooks');
const bubbleSort = require('./bubblesort');

function generateRandomArray(size) {
    return Array.from({ length: size }, () => Math.floor(Math.random() * size));
}

function generateSortedArray(size) {
    return Array.from({ length: size }, (_, i) => i);
}

function generateReverseSortedArray(size) {
    return Array.from({ length: size }, (_, i) => size - i);
}

function runBenchmark(label, sortFn, data) {
    const dataCopy = [...data];

    const start = performance.now();
    const result = sortFn(dataCopy);
    const end = performance.now();

    // Verify sorted
    for(let i=0; i<result.length-1; i++) {
        if(result[i] > result[i+1]) {
            throw new Error(`${label} failed to sort!`);
        }
    }

    return end - start;
}

const SIZE = 10000;

console.log(`Generating data (size=${SIZE})...`);
const randomData = generateRandomArray(SIZE);
const sortedData = generateSortedArray(SIZE);
const reverseData = generateReverseSortedArray(SIZE);

console.log('Running benchmarks...\n');

const scenarios = [
    { name: 'Random', data: randomData },
    { name: 'Sorted', data: sortedData },
    { name: 'Reverse', data: reverseData }
];

console.log('| Scenario | Bubble Sort (ms) | Native Sort (ms) |');
console.log('|---|---|---|');

scenarios.forEach(scenario => {
    // Run Bubble Sort
    const bubbleTime = runBenchmark('BubbleSort', bubbleSort, scenario.data);

    // Run Native Sort
    const nativeTime = runBenchmark('NativeSort', (arr) => arr.sort((a, b) => a - b), scenario.data);

    console.log(`| ${scenario.name} | ${bubbleTime.toFixed(2)} | ${nativeTime.toFixed(2)} |`);
});
