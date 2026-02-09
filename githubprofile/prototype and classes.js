//chrome 
// arr.toString();
// '0,1,2'
// arr.hasOwnProperty("1");
// true
// arr.prototype
// undefined
// arr.__proto__
// [at: ƒ, concat: ƒ, copyWithin: ƒ, fill: ƒ, find: ƒ, …]at: ƒ at()concat: ƒ concat()constructor: ƒ Array()copyWithin: ƒ copyWithin()entries: ƒ entries()every: ƒ every()fill: ƒ fill()filter: ƒ filter()find: ƒ find()findIndex: ƒ findIndex()findLast: ƒ findLast()findLastIndex: ƒ findLastIndex()flat: ƒ flat()flatMap: ƒ flatMap()forEach: ƒ forEach()includes: ƒ includes()indexOf: ƒ indexOf()join: ƒ join()keys: ƒ keys()lastIndexOf: ƒ lastIndexOf()length: 0map: ƒ map()pop: ƒ pop()push: ƒ push()reduce: ƒ reduce()reduceRight: ƒ reduceRight()reverse: ƒ reverse()shift: ƒ shift()slice: ƒ slice()some: ƒ some()sort: ƒ sort()splice: ƒ splice()toLocaleString: ƒ toLocaleString()toReversed: ƒ toReversed()toSorted: ƒ toSorted()toSpliced: ƒ toSpliced()toString: ƒ toString()unshift: ƒ unshift()values: ƒ values()with: ƒ with()Symbol(Symbol.iterator): ƒ values()Symbol(Symbol.unscopables): {at: true, copyWithin: true, entries: true, fill: true, find: true, …}[[Prototype]]: Object
// arr.__proto__.__proto__
// {__defineGetter__: ƒ, __defineSetter__: ƒ, hasOwnProperty: ƒ, __lookupGetter__: ƒ, __lookupSetter__: ƒ, …}
// arr.__proto__.__proto__.__proto__
// null

const obj1={
    name:"kartik",
    greet:function(){
        console.log("Hello ji")
    }
}
console.log(obj1.hasOwnProperty("age"));
// const obj2={
//     age:"21"
// }
// obj2.__proto__=obj1;//obj2 ka papa hai obj1 =>__ ka matlab ek level upar jana hai
// console.log(obj.hasOwnProperty("name"));

// in real application =>to create an obj 

const obj2=Object.create(obj1);
obj2.age=21;
console.log(obj2.age,obj2.name);

