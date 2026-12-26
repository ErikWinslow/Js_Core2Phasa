// =============================================================================

// Task 1

// const color1 = Symbol("red");
// const color2 = Symbol("Blue");

// console.log(color1 === color2) ; // qani vor amen symbol uniq-a

// const sym = Symbol();

// console.log(typeof sym) ; // Symbol

// =============================================================================

// Task 2

// const id = Symbol("id")

// const user = {
//     name:"Erik",
//     age:20,
//     [id]:10,
// }

// console.log(user[id]) ;

// console.log(Object.keys(user)) ; // Chi veradarzni Symbol@ key


// =============================================================================

// Task 3

// const normal = Symbol("normal")

// const for1 = Symbol.for("for1");

// const for2 = Symbol.for("for1");

// const for3 = Symbol.for("for2");

// console.log(for1 === for2) ; // true
// console.log(for1 === for3) ; // false

// console.log(Symbol.keyFor(for1)) ; // cuyc e tali nra key

// console.log(Symbol.keyFor(normal));// undefined qani vor canki mej chka

// =============================================================================

// Task 4

// const id = Symbol("id");
// const pass = Symbol("pass");

// const user = {
//     name:"Erik",
//     age:20,
//     isAdmin:true,
//     [id]:13,
//     [pass]:1234,
// }

// console.log(Object.keys(user)) // kta bolor string key-er@ baci symbolneric
// console.log(Object.getOwnPropertyNames(user)) //  nuyn zev kta bolor keyer@ baci symbol
// console.log(Object.getOwnPropertySymbols(user))// kta bolor Symbol keyer@
// console.log(Reflect.ownKeys(user)) // kta bolor Keyer@ chnayac Symbola te voch
