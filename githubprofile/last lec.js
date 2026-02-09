// 'use strict'
// this allow us to get error on bugs
// var a=10;
// b=20;
// console.log(a,b);
// console.log(window);//ye error deta hai kyuki node js me iska name global hai
// console.log(global);
// this keword in global scope =>Nodejs(null obj) , in browser it points to window
// console.log(this);

// const user = {
//     name: "kartik",
//     greet: function () {
//         console.log(`${this.name}`);
//     }
// }


// const user2={
//     name:"mohit",
//     // greet: function () {
//     //     console.log(`${this.name}`);
//     // }
// }
// user.greet();      // "kartik",this->user
// user2.greet = user.greet;
// user2.greet();    // "mohit",this->user2

'use strict'
function greet(){
    console.log(this);//if we use 'this' without telling what to point ,it point to window obj
    // to resolve this bug we use =>'use strict'
}
greet();
