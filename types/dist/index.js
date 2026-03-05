function fn4(age = 12) {
    if (typeof age === "string") {
        return age.toUpperCase();
    }
    else if (typeof age === "number") {
        return age;
    }
    return "";
}
let str = "hello type script";
console.log(fn4(str));
export {};
