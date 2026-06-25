const myCountry = {
    country: "Tanzania",
    capital: "Dar es salaam",
    language: "Swahili",
    population: 32,
    neighbours: ["Kenya", "Uganda", "Rwanda"],

    describe: function () {
        console.log(
        this.country+" has "+this.population+
        " million "+this.language+"-speaking people, "+this.neighbours.length+" neighbouring countries and a capital called "+this.capital
        );
    },

    checkIsland: function () {
        this.isIsland = this.neighbours.length === 0 ? true : false;
    }
};

myCountry.population += 2;
myCountry["population"] -= 2;

myCountry.describe();

myCountry.checkIsland();
console.log("Is Island:", myCountry.isIsland);