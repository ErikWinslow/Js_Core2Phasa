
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


// ====================================================================================================================================================

// Task 9

// function Rectangle (width , height) {

//   this.width = width ;
//   this.height = height ;

//   this.getArea = function(){
//     return this.width * this.height ;
//   }

//   this.getPerimeter = function () {
//     return 2 * (this.width + this.height)
//   }

//   this.isSquare = function () {
//     return this.width === this.height
//   }

// }

// const r1 = new Rectangle (4, 5)
// const r2 = new Rectangle (3, 3)

// console.log(r1.getArea(), r1.getPerimeter(), r1.isSquare()); // 20 18 false
// console.log(r2.isSquare());                                  // true
// console.log(Object.keys(r1));                                // [ 'width', 'height' ]
// console.log(r1.getArea === r2.getArea); 

// ====================================================================================================================================================

// Task 10

// function Shape (name) {
//     this.name = name ; 
// }

// Shape.prototype.describe = function () {
//     return `${this.name} with area ${this.getArea()}`
// }

// function Circle (radius) {
//     Shape.call(this , "Circle")
//     this.radius = radius ;
// }

// Circle.prototype = Object.create(Shape.prototype) ;

// Circle.prototype.constructor = Circle ;

// Circle.prototype.getArea = function () {
//     return Math.round(Math.PI * this.radius ** 2 * 100) / 100 ;
// }

// const c = new Circle(2);
// console.log(c.describe());                                // Circle with area 12.57
// console.log(c instanceof Circle, c instanceof Shape);    // true true
// console.log(c.constructor === Circle);                   // true
// console.log(Object.getPrototypeOf(Circle.prototype) === Shape.prototype); // true

// ====================================================================================================================================================

// Task 11

// const personProto = {

//    greet () {
//      return `Hello my name is ${this.name}, ${this.age} years old`
//    },

//    birthday () {
//     return ++this.age;
//    },
// }

// function createPerson (name , age) {
//     const Human = Object.create(personProto) ;

//     Human.name = name ; 
//     Human.age = age ; 

//     return  Human;
// }

// const ani = createPerson("Ani", 20);
// const aram = createPerson("Aram", 25);
// console.log(ani.greet());                                    // Hi, I am Ani, 20 years old
// console.log(ani.birthday(), ani.age, aram.age);             // 21 21 25
// console.log(Object.getPrototypeOf(ani) === personProto);    // true
// console.log(ani.greet === aram.greet);                      // true
// console.log(Object.keys(ani)); 


// ====================================================================================================================================================

// Task 12

// function splitProperties (obj) {

//     let own = [] ;
//     let inherited = [] ;

//     for (let key in obj){
//         if (Object.hasOwn(obj , key)) {
//             own.push(key)
//         } else {
//         inherited.push(key) ;
//         }
//     }
//     return {own , inherited}
// }

// const base = { a: 1, b: 2 };
// const child = Object.create(base);
// child.c = 3;
// console.log(splitProperties(child));
// // { own: [ 'c' ], inherited: [ 'a', 'b' ] }
// console.log(splitProperties({ x: 1 }));
// // { own: [ 'x' ], inherited: [] 


// ====================================================================================================================================================

// Task 13

// function getChain (obj) {

//     const arr = [] ;

//     let proto = Object.getPrototypeOf(obj) ;

//     while (proto !== null) { 
//         arr.push(proto.constructor.name) ;
//         proto = Object.getPrototypeOf(proto) ; 
//     } // i skzbane porceci prost@ zangvac poxancey
//     // bayc heto mtaceci aveli lav klini verjin prototype pahem 
//     // ev qani der null-in chi hase qcumenq arr mej ev noric proton tarmacnumenq
//     // chishtn asac miqich googlem are

//     return arr;

// }


// console.log(getChain([]));                  // [ 'Array', 'Object' ]
// console.log(getChain(new Date()));          // [ 'Date', 'Object' ]
// console.log(getChain(function () {}));      // [ 'Function', 'Object' ]
// console.log(getChain(Object.create(null))); // []


// ====================================================================================================================================================

// Task 14

// function myInstanceOf (value , constructor) {

//     if (value === null || typeof value !== "object" && typeof value !== "function") {return false}
//     const target = constructor.prototype ;

//     if (!target || typeof target !== "object") {
//        throw new TypeError("Right-hand side of instanceof is not an object")
//     }

//     let proto = Object.getPrototypeOf(value) ;

//     while (proto !== null) {
//         if (proto === target) return true ;
//         proto = Object.getPrototypeOf(proto)
//     }
//     return false ;

// }

// console.log(myInstanceOf([], Array), myInstanceOf([], Object)); // true true
// console.log(myInstanceOf({}, Array));                            // false
// console.log(myInstanceOf(5, Number), myInstanceOf(null, Object)); // false false
// console.log(myInstanceOf(Object.create(null), Object)); 


// ====================================================================================================================================================

// Task 15

// Object.defineProperty(Array.prototype, 'last', {  // КУДА: прототип всех массивов, ИМЯ: 'last'
//    value: function () {                           // сам метод (function, чтобы был this)
//       return this.at(-1);                         // последний элемент или undefined
//    },
//    enumerable: false,                             // не показывать в for...in
// });

// // Gor jan esi karas daje chnayes esi claudem arel bayc kuzenay vor inz bacatreyr sra masin )

// console.log([1, 2, 3].last(), [].last()); // 3 undefined
// const keys = [];
// for (const key in [10, 20]) keys.push(key);
// console.log(keys);  
