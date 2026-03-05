
// let arr2: [number, string, boolean] = [12, "str", true]; //tuples
// let arr1: Array<number> = [12, 12, 90];
// console.log(arr2)
// interface obj {
//   name: string;
//   isBoy: boolean;
//   weight: number;
//   choices: [string, string, string, number, boolean];
// }
// type objType = {
//   name: string;
//   isBoy: boolean;
//   weight: number;
//   choices: [string, string, string, number, boolean];
// };
// let obj1: obj = {
//   name: "Newton",
//   isBoy: true,
//   weight: 55,
//   choices: ["trading", "webDev", "Driving Bmw", 12, false],
// };
// let obj2: objType = {
//   name: "Newton",
//   isBoy: true,
//   weight: 55,
//   choices: ["trading", "webDev", "Driving Bmw", 12, false],
// };
//  console.log(obj1,"obj 1") //obj1
//  console.log(obj2,"obj 2") // obj 2


//  function fn():void{
//     console.log("i am function without return")
//  }
//  interface fn1ReturnObjSkeleton{
// name1:string,
// age:number,
// isMale?:boolean
//  }
//  function fn1(name1:string ="Newton",age:number=21,isMale :boolean =true): fn1ReturnObjSkeleton{
     
//      return {name1,age,isMale}
//  }
//  console.log(fn1())
// function fn3(arr :[number,string,boolean]=[12,"hello",true]) :[number,string,boolean]{
// return [21,"Newton",true]
// }
// console.log(fn3())
function fn4(age:number|string =12):number|string{
if(typeof age ==="string"){
    return age.toUpperCase()
}else if(typeof age=== "number"){
 return age
}
return ""
}
let str ="hello type script"
console.log(fn4(str))