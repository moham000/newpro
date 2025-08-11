//  let add =(a, b)=>  a + b;

//  console.log(add(5, 10));
 
// function greet() {
//     console.log("Hello, World!");
// }
//     greet();

// let stuent =['mohammed', 'ali', 'ahmed', 'sarah'];

// stuent.push('khahld')
// // console.log(stuent.length );
// stuent.pop()
// stuent.unshift(
//     'hammed'
// )
// stuent.splice(0, 1);
// stuent.shift()
// console.log(stuent);


// let person = {  
// name:'mohamed',
// city:'cairo',
// age:20,

// greet: function(){
//     console.log('hello');
    
// }

// }
// console.log(person.name);
// console.log(person.city);
// console.log(person.age);
// person.greet();



let car={}
car.model ='corolla'
car.brand='toyota'
car.color='red'

car.move= function(){
    this.color='black';
}
car.move()
console.log(car);



//// Constructor Functions 

// function person(name,age,city,greet){
//     this.name=name;
//     this.age=age;
//     this.city=city;
//     this.greet=greet
// }

// let person1= new person('mojed',12,'jahhhd','kiwi')
// let person2= new person('mohad',15,'riyhd','orange')


// console.log(person1);
// console.log(person2);
let elm= document.getElementById('k')
elm.innerHTML="hello mhammed"
elm.style.color="red";
elm.style.fontSize="20px";
elm.style.backgroundColor="yellow";
elm.style.fontWeight="bold";




document.getElementById('btu').addEventListener('click', function() {
   let kaka=document.getElementById("e")
   kaka.innerHTML = "fff";
   kaka.style.color="red";
   kaka.style.fontSize="20px";
   kaka.style.padding="20px";
   kaka.style.fontWeight="bold";


  });


 