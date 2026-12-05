
// Task 1

// const animal = {
//   eats: true,
//   sound() { return "..."; },
// };
// const dog = Object.create(animal);
// dog.sound = function () { return "Woof"; };
 
// console.log(dog.eats, dog.sound(), animal.sound()); //  ays depqum true , woof , "..."

// console.log(Object.keys(dog), "eats" in dog, Object.hasOwn(dog, "eats")); // ays depqum eats , true , true

// voch parzvec vor hasOwn kta false qani vor hasOwn stugume menak ira property-er@ isk eats jarangela animal-ic

// Object.keys-@ kta ['sound'] voch te eats Object keys-@ veradarznume menak ir property-ner@ dog object-ic


// ====================================================================================================================================================

// Task 2

// function Team(name) {
//   this.name = name;
// }
// Team.prototype.members = []; // Zangvac@ stexcvume mek angam u drvume prototype a ev b objectner@ iranq irenc member chunen
// // constructor-@ menak talis e irenc name  dra hamarel a ev b members cuycent tali menak zanvaci vra Team.Prototype
 
// const a = new Team("A");
// const b = new Team("B");
 
// a.members.push("Ani"); // menak qcume zangvaci mej menak Ani
// console.log(b.members); // Ani
 
// a.members = ["Aram"]; // zangvaci mej eli qcum e eli zangvac ev a darnum e arden Aram
// console.log(a.members, b.members); // Aram Ani

// ====================================================================================================================================================

// Task 3

// function Cat(name) {
//   this.name = name;
// }
// const tom = new Cat("Tom");
 
// Cat.prototype.meow = function () {
//   return this.name + " meows";
// };
// console.log(tom.meow()); // stex klni Tom Meow qani vor cat prototype-@ eli method-e ir mej stexcum ev nra methodic karoxen ogtvel iren patkanox objectner@
 
// Cat.prototype = {
//   purr() { return "purr"; },
// };
// const kitty = new Cat("Kitty");
 
// console.log(typeof tom.purr, typeof kitty.meow, kitty.purr()); // stex klini object , object  , Kitty
// console.log(tom instanceof Cat, kitty instanceof Cat); // true , true


// inz tvume qani vor tom.meown ev kitty.meow chen veradarznum arjeq veradarznume undefined 

// ====================================================================================================================================================

// Task 4

// function Car() {}
// const car = new Car();
// console.log(car.constructor === Car, Object.hasOwn(car, "constructor")); // true , true // che parzvec true false qani vor car nra copy-n chuni constructor
// qani vor menq stexcumenq Car copy-n ev nranc karucvacq@ nuynen hetevabar constructor-elen unen irenc mej
 
// Car.prototype = { drive() {} };
// const car2 = new Car();
// console.log(car2.constructor === Car, car2.constructor === Object); // true , true //  false , true sa chhaskcac

// ====================================================================================================================================================

// Task 5

// function User(name) {
//   this.name = name;
// }
// User.prototype.hi = function () {
//   return "Hi, " + this.name;
// };
 
// const ani = new User("Ani");
// const hi = ani.hi; // chhaskaca
 
// console.log(ani.hi()); // Hi Ani
// console.log(hi.call({ name: "Aram" })); // Hi Aram
// console.log(ani.hi === User.prototype.hi) // true


// ====================================================================================================================================================

// Task 6


// const dict = Object.create(null);
// dict.apple = 3;
 
// console.log(Object.getPrototypeOf(dict)); // null // sra prototype-@ miangamic null-in e nayelu
// console.log("toString" in dict, typeof dict.hasOwnProperty); // false , undefined // ira veradarznox arjeq chuni 
// console.log(Object.hasOwn(dict, "apple")); // false // true  ay sa chhaskaca xi 

// ====================================================================================================================================================

// Task 7

// const base = { x: 1 };
// const obj = Object.create(base);
// obj.y = 2;
 
// const keys = [];
// for (const key in obj) keys.push(key);
 
// console.log(keys, Object.keys(obj)); // keys [y , x] Object.keys(obj)-> y qani vor himnakanum y property uni menak obj


// ====================================================================================================================================================

// Task 8

// const a = {};
// const b = Object.create(a); // b = a {}
// const c = Object.create(b); // c = b = a {}
 
// console.log(a.isPrototypeOf(c), c.isPrototypeOf(a)); // true , false
// console.log(Object.getPrototypeOf(c) === b, Object.getPrototypeOf(c) === a); // true , false
// console.log(Object.prototype.isPrototypeOf(c)); // es chhaskaca 
