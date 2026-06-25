function describeCountry(country, population, capitalCity) {
    return country+" has " +population+" million people and its capital city is "+capitalCity;
}

let c1 = describeCountry("Finland", 6, "Helsinki");
let c2 = describeCountry("Tanzania", 33, "Dar es salaam");
let c3 = describeCountry("Kenya", 30, "Mombassa");

console.log(c1);
console.log(c2);
console.log(c3);