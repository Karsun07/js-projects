// Global scope
// this keyword=>global scope in node js=>{}
//but in browser it points to window obj
    
// console.log(this);

// Function
// eg. user.greet()=>this will point to user
// if someone invoke this function then it will point to that

// Normal function =>when no one is invoking function
// Non Strict Mode:it will point window obj
// Strict Mode:undefined
// 'use strict'
// function greet(){
//     console.log(this);
// }
// greet();//no invoking

// arrow function=>It takes this from lexical scope

// building a timer

// const stopWatch={
//     second:0,
//     start:function(){
//         setInterval(function(){
//             this.second++;//in normal function when no invoking =>this is undefined=>so NaN
//             console.log(this.second);

//         },1000)
//     }
// }
// stopWatch.start();

// we use arrow fn=>it takes this from its lexical scope=>it will come out of fn and see start 
// start has a 'this'=>and it points to stopWatch obj
//so our operation will be succesfull
const stopWatch = {
    second: 0,
    start: function () {
        setInterval(() => {
            this.second++;
            console.log(this.second);
        }, 1000);
    }
};

stopWatch.start();//1 2 3 4 ...


