function percentageOfWorld1(population){
    return (population / 7900) * 100
}
const population = [1441,3456,8987,1234];

console.log(population.length === 4);

const percentages = [
    percentageOfWorld1(population[0]),
    percentageOfWorld1(population[1]),
    percentageOfWorld1(population[2]),
    percentageOfWorld1(population[3])
];
console.log(percentages);