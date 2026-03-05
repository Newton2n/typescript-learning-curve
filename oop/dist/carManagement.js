class car {
    constructor(brand, model, maxSpeed) {
        this.secret = "";
        this.brand = brand;
        this.model = model,
            this.maxSpeed = maxSpeed;
        this.secret = "I will own a super car in future";
    }
    spec() {
        console.log(`Brand Name:${this.brand} ,Model is ${this.model}`);
    }
    drive() {
        console.log(`My max speed is ${this.maxSpeed} km/h`);
    }
    canBe() {
        console.log(`${this.secret}`);
    }
}
const bmw = new car("bmw", "m5", 400);
console.log(bmw.spec());
console.log(bmw.drive());
console.log(bmw.canBe());
export {};
