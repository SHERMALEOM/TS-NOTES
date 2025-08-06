"use strict";
let a = 10;
let b = 20;
let c = false;
let d = 10;
d = "hello";
console.log(d.toUpperCase());
let e = 10;
e = "hello";
if (typeof e === "string")
    console.log(e.toUpperCase());
if (typeof e === "number")
    console.log(e.toFixed(2));
let c1 = {
    name: "John",
    age: 30,
    prn: 123456
};
console.log(c1);
let c2 = {
    name: "John",
    age: 30,
    prn: 123456,
    isactive: true
};
console.log(c2);
let ans = {
    name: "John",
    age: 30,
    prn: 123456
};
console.log(ans);
let c5 = {
    name: "om"
};
console.log(c5);
// constructor in js 
// public private and protected in js 
class customerr {
    constructor(nav, ag, custid) {
        this.name = nav;
        this.age = ag;
        this.customerid = custid;
    }
    agee() {
        this.age + 20;
        return this.age;
    }
}
// in public we can access the variable outside the class
// in private we can access the variable only inside the class
// in protected we can access the variable inside the class and also in the child class
let c6 = new customerr("om", 20, 123456);
console.log(c6.name);
console.log(c6.agee()); // by making a function inside a class we can access that does not lead to accidental changes
console.log(c6.customerid);
// GENERICS IN TS
//Generics:template
// it helps to make the code short like if we wnna add number and string then we have to do union for that
// but with generics we can do it in a single line
// function values<g>(a:g):g{
//     return a;
// } we can  <any word>
function values(a) {
    return a;
}
console.log(values(200));
console.log(values("hello"));
console.log(values(true));
console.log(values([1, 2, 3]));
