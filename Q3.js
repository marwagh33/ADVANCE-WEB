function Circle(radius) {
    this.radius = radius;

    this.getArea = function () {
        return Math.PI * this.radius * this.radius;
    };

    this.getPerimeter = function () {
        return 2 * Math.PI * this.radius;
    };
}


let circy = new Circle(11);
console.log("The Area = "+circy.getArea());

let circy2 = new Circle(4.44);
console.log("The Perimeter = "+circy2.getPerimeter());