let a:number=10;
let b:number=20;
let c:boolean=false;
let d:any=10;
d="hello";
console.log(d.toUpperCase());
let e:unknown=10;
e="hello";
if(typeof e === "string") 
console.log(e.toUpperCase());
if(typeof e === "number")
console.log(e.toFixed(2)); 
// thise will show error because unkown checiks an checks 
type customer={
    name:string,
    age:number,
    prn:number
}

let c1:customer={
    name:"John",
    age:30,
    prn:123456
}
console.log(c1);

// type customer={
//     isactive:boolean,
// }
// let c1:customer={
//     isactive:true,
// }  // for further of key and value we cant  add in type 

// for interface we can add more key and value

interface customer1{
    name:string,
    age:number,
    prn:number
}
interface customer1{
    isactive:boolean
}
let c2:customer1={
    name:"John",
    age:30,
    prn:123456,
    isactive:true
}
console.log(c2);


// optional property in interface

interface admin{
    name :string,
    age:number,
    prn:number,
    isactive?:boolean // ? means optional property
}

let ans:admin={
name:"John",
age:30,
prn:123456
}
console.log(ans);

// partial meathod in js 

interface customer5{
    name:string,
    age:number,
    custoid:(number|string),
}

let c5:Partial<customer5> = {
    name:"om"
}
console.log(c5);

// constructor in js 

// public private and protected in js 
class customerr{
   public name:string;
   private age:number;
    customerid:(number|string);
    constructor(nav:string, ag:number, custid:(number|string)) {
        this.name = nav;
        this.age = ag;
        this.customerid = custid;
    }

    agee():number{
        this.age+20
        return this.age;
    }
}

// in public we can access the variable outside the class
// in private we can access the variable only inside the class
// in protected we can access the variable inside the class and also in the child class


let c6=new customerr("om", 20, 123456);
console.log(c6.name);
console.log(c6.agee());// by making a function inside a class we can access that does not lead to accidental changes
console.log(c6.customerid);



// GENERICS IN TS
//Generics:template
// it helps to make the code short like if we wnna add number and string then we have to do union for that
// but with generics we can do it in a single line
// function values<g>(a:g):g{
//     return a;
// } we can  <any word>
function values<g>(a:g):g{
    return a;
}
console.log(values(200));
console.log(values("hello"));
console.log(values(true));
console.log(values([1, 2, 3]));