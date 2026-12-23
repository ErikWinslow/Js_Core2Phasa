// Task 2

// const scores = {};
// const ani = { id: 1 };
// const aram = { id: 2 };

// scores[ani] = "first";
// scores[aram] = "second";

// console.log(scores[ani]);
// console.log(Object.keys(scores));

// const obj = new Map();
// obj.set(ani, 'first');
// obj.set(aram,'second') ;

// console.log(obj.get(ani));

// Task 3

// const obj = {
//   b: 1,
//   2: "two",
//   a: 2,
//   1: "one",
//   [Symbol("s")]: 3,
// };

// console.log(Object.keys(obj));
// console.log(JSON.stringify(obj));

// Task 4

// const user = {
//   profile: { city: "Yerevan" },
//   getAge() { return 20; },
// };

// console.log(user.profile?.city, user.address?.city); // yerevan undefiend
// console.log(user.address?.city ?? "unknown"); // unknown ete chka
// console.log(user.getAge?.(), user.getName?.()); // 20 undefined
// console.log(user.address.city);

// Task 5

// const temp = {
//   celsius: 25,
//   get fahrenheit() {
//     return this.celsius * 9 / 5 + 32;
//   },
//   set fahrenheit(value) {
//     this.celsius = (value - 32) * 5 / 9;
//   },
// };

// console.log(temp.fahrenheit);
// temp.fahrenheit = 212;
// console.log(temp.celsius, temp.fahrenheit);
// console.log(Object.keys(temp));

// Task 6

// const obj = { a: undefined, b: 2 };

// console.log(obj.a === obj.c);
// console.log("a" in obj, "c" in obj); // true false

// delete obj.b;
// console.log(obj, delete obj.zzz, Object.keys(obj).length);

// Task 7

// const secret = Symbol("secret");
// const obj = { visible: 1, [secret]: 42 };

// console.log(Object.keys(obj), JSON.stringify(obj));
// console.log(obj[secret]);
// console.log(Reflect.ownKeys(obj));

// Task 8

// let calls = 0;
// const obj = {
//   get now() {
//     calls++;
//     return "value";
//   },
// };

// obj.now = "changed";
// console.log(obj.now);

// const copy = { ...obj };
// console.log(calls);
// console.log(Object.getOwnPropertyDescriptor(copy, "now"));

// Task 9

// const obj = {
//     firstName: "Gago" ,
//     lastName: "Manukyan",
//     get fullname () {
//       return this.firstName +" "+ this.lastName ;
//     },
//     set fullname (value) {
//         let arr = value.split(" ") ;
//         this.firstName = arr[0];
//         this.lastName = arr[1];
//     }
// }

// console.log(obj.fullname) ;

// obj.fullname = "Aram Sargsyan" ;

// console.log(obj.firstName , obj.lastName) ;

// Task 10

// class Rectangle {
//     #height
//     #width
//     constructor (height , width) {
//        this.#height = height ;
//        this.#width =  width ;
//     }
//     get width () {
//        return this.#width ;
//     }
//     get height () {
//        return this.#height ;
//     }
//     set width (value) {
//       if (!Number.isFinite(value) || value < 0) {
//         throw new RangeError("Size must be a positive number")
//       }
//       this.#width = value ;
//     }
//     set height (value) {
//       if (!Number.isFinite(value) || value < 0) {
//         throw new RangeError("Size must be a positive number")
//       }
//       this.#height = value ;
//     }
//     get area () {
//       return this.#height * this.#width ;
//     }
// }

// const r = new Rectangle(4, 5);
// console.log(r.area);            // 20
// r.width = 10;
// console.log(r.width, r.area);   // 10 50
// try {
//   r.height = -3;
// } catch (e) {
//   console.log(e.message);       // Size must be a positive number
// }
// console.log(r.height);

// Task 11

// function getByPath(obj, path) {
//   let curr = obj;

//   let arr = path.split(".");

//   for (const key of arr) {
//     if (curr === null || typeof curr === "undefined") return undefined ;
//     curr = curr[key] ;
//   }
//   return curr
// }

// const data = { user: { address: { city: "Yerevan" }, tags: ["js", "ts"] } };
// console.log(getByPath(data, "user.address.city")); // Yerevan
// console.log(getByPath(data, "user.tags.1")); // ts
// console.log(getByPath(data, "user.phone.number")); // undefined
// console.log(getByPath(null, "a.b"));


// Task 12
// function pick (obj , keys) {
//     let obj_arr = Object.entries(obj);

//     let filtred_key = obj_arr.filter((el) => keys.includes(el[0])) ;

//     let res =  Object.fromEntries(filtred_key) ;

//     return res ; //
// }

// function omit (obj , keys) {
//     let obj_arr = Object.entries(obj);

//     let filtred_key = obj_arr.filter((el) => !keys.includes(el[0])) ;

//     let res =  Object.fromEntries(filtred_key) ;

//     return res ; //
// }

// const user = { name: "Ani", age: 20, password: "1234", city: "Yerevan" };
// console.log(pick(user, ["name", "city"]));  // { name: 'Ani', city: 'Yerevan' }
// console.log(omit(user, ["password"]));      // { name: 'Ani', age: 20, city: 'Yerevan' }
// console.log(Object.keys(user).length);      // 4


// Task 13

// function invert(obj) {
//     let obj_arr = Object.entries(obj) ;
    
//     let reverse_obj = obj_arr.map((el) => [el[1] , el[0]]) ;
    
//     let res = Object.fromEntries(reverse_obj)

//     return res
// }

// console.log(invert({ a: "x", b: "y" }));      // { x: 'a', y: 'b' }
// console.log(invert({ am: "Armenia", fr: "France" }));
// // { Armenia: 'am', France: 'fr' }
