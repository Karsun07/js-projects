class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    sayHi(){
        console.log(`Hi ${this.name}`);
    }
}
const p1=new Person("kartik",21);
p1.sayHi();

// inheritance =>use extends for inheriting , and super for getting previous things
class Customer extends Person{
    constructor(name,age,account,balance){
        
        super(name,age);
        this.account=account;
        this.balance=balance;
    }
    checkBalance(){
        return this.balance;    
    }
}
const c1=new Customer("Mohit",32,12,10000);
console.log(c1.checkBalance());
