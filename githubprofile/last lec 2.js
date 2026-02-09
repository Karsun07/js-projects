// what if we have a 100 of users =>will we make 100 user100.greet=user.greet
// we will declare the function in global scope and then we give 'this'  to it

function greet(){
    console.log(`Hi ${this.name}`);
}
function incrementAge(value,newName){
    this.age+=value;
    this.name=newName;
}
const user = {
    name: "kartik",
    age:21
}
const user2={
    name:"mohit",
    age:35
}
// call
// greet.call(user);
// greet.call(user2);
// incrementAge.call(user,5,"abc");//first is for the this keyword second is the argument
// console.log(user);
// incrementAge.call(user2,10,"xyz");
// console.log(user2);

// apply=>pass the arguments as an array =>rest is same as call
// incrementAge.apply(user,[5,"xyz"]);
// console.log(user);

// bind
const incr=incrementAge.bind(user,5,"abc");//it returns when we want 
incr();
console.log(user);
