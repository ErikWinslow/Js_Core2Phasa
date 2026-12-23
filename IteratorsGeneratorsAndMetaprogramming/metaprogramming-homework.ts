// Task 1

//=======================================================================================================================

// class NumberRange {
//     from:number
//     to:number
//     constructor (from:number , to:number) {
//         this.from = from ;
//         this.to = to
//     }
//     [Symbol.iterator](){
//        let current = this.from ;
//        let end = this.to ;

//        return {
//          next() {
//            if (current <= end){
//            return {value:current++,done:false} 
//            };           
//            return {value:undefined , done: true} ;
//          }
//        }
//     }
// }




// const r = new NumberRange(1, 5);
// console.log([...r]);           // [ 1, 2, 3, 4, 5 ]
// for (const n of new NumberRange(3, 4)) console.log(n); // 3, then 4
// console.log([...new NumberRange(5, 1)]); // []


//=======================================================================================================================

// Task 2

// function countdown (n:number) {
//     let curr:number = n ;       
//     return {
//         [Symbol.iterator]() {         
//            return this ;
//         },
//         next () {
//            if (curr >= 1) return {value:curr-- , done: false} ;
//            return {value:undefined , done:true}
//         }
//     }
// }

// const it = countdown(3);
// console.log(it.next()); // { value: 3, done: false }
// console.log([...it]);   // [ 2, 1 ]
// console.log(it.next()); // { value: undefined, done: true }

//=======================================================================================================================

// Task 3


// function* gen() {
//   yield 1;
//   yield 2;
//   return 3;
// }
 
// const g = gen();
// console.log(g.next()); // {value: 1 , done:false}
// console.log(g.next()); // {value: 2 , done:false}
// console.log(g.next()); // {value: 3 , done:true}
// console.log(g.next()); // {value: undefined , done:true}
// console.log([...gen()]); // [1,2,3]<- sxal qani vor return@ chi mtnum genrator function-i mej


//=======================================================================================================================

// Task 4

// function* fibonacci ():Generator<number>{
    
//     let fib_first:number = 0 ;
//     let fib_last:number = 1 ;

//     while(true) {
//       yield fib_first;

//       let next_num = fib_first + fib_last ;

//       fib_first = fib_last;
//       fib_last = next_num;
//     }
// }

// function* take<T>(iterable:any , n:any):Generator<T> {
//     let count = 0;

//     if (n <= 0) return ;

//     for (let el of iterable) {
//         yield el ;
//         count++;
//         if(n === count) return ;
//     }
// }

// // fibonacci-n djvarota miqich claude-em ogtagorcel

// console.log([...take(fibonacci(), 10)].join(", ")); // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
// console.log([...take("hello", 3)]);      // [ 'h', 'e', 'l' ]
// console.log([...take([1, 2], 5)]);       // [ 1, 2 ]


//=======================================================================================================================

// Task 5

// const user = { name: "Ani" };
// Object.defineProperty(user, "id", {
//   value: 7,
//   writable: false,
//   enumerable: false,
// });
 
// user.id = 99;
 
// console.log(user.id); // 7
// console.log(Object.keys(user), JSON.stringify(user)); // ['name'] {'name':"ani"} ;
// console.log(Object.getOwnPropertyDescriptor(user, "id")); // {value:7 , writable:false , enumarable:false , configurable:false } ;


//=======================================================================================================================

// Task 6


// const a = Object.preventExtensions({ x: 1 });
// const b = Object.seal({ x: 1 });
// const c = Object.freeze({ x: 1 });
 
// for (const obj of [a, b, c]) {
//   obj.y = 2;     // add
//   obj.x = 5;     // change
//   delete obj.x;  // delete
// }
 
// console.log(a, b, c);// {x:1} {x:1} {x:1} {x:1}
// console.log(Object.isExtensible(a), Object.isSealed(b), Object.isFrozen(c)); // true true true

//=======================================================================================================================

// Task 7

// class Money {
//     private amount:number 
//     private currency:string

//     constructor (amount:number , currency:string) {
//          this.amount = amount ;
//          this.currency = currency ; 
//     }

//     [Symbol.toPrimitive](hint:any) {
//         if (hint === "string") return `${this.amount} ${this.currency}`;

//         return this.amount ;
//     }
// }

// const price = new Money(1500, "AMD");
// console.log(`${price}`);     // 1500 AMD
// console.log(price + 500);    // 2000
// console.log(price * 2);      // 3000
// console.log(price > 1000);   // true
// console.log(String(price));  // 1500 AMD

//=======================================================================================================================

// Task 8

// function highlight(strings:TemplateStringsArray, ...values:any) {
//     let result = strings[0] ;

//     for (let i = 0 ;  i < values.length ; ++i) {
//        result += "["+values[i]+"]"+strings[i + 1]
//     }

//     return result ;
// }

// ete inch typeScript-ov claude ognuma sovorelu npatakov

// const userName = "Ani";
// const age = 20;
// console.log(highlight`Hello ${userName}, you are ${age} years old`);
// // Hello [Ani], you are [20] years old
// console.log(highlight`No values here`);
// // No values here

//=======================================================================================================================

// Task 9

// function withDefault (obj:Record<string , any> , defaultValue:any) {
//     return new Proxy(obj, {
//        get (target , key) {
//           if (key in target) {
//           return Reflect.get(target , key) ;
//           }
//           return defaultValue ;
//         }
//     }) 
// }

// const settings = withDefault({ theme: "dark" }, "not set");
// console.log(settings.theme);     // dark
// console.log(settings.language);  // not set
// settings.language = "hy";
// console.log(settings.language);  // hy


//=======================================================================================================================

// Task 10

// function validated (obj:any) {
//    return new Proxy(obj , {
//       set (target , key , value) {
//         let isValid = Number.isInteger(value) && value >= 0 && value <= 150 ;
//          if(key === 'age' && !isValid) {
//             throw new TypeError("Invalid age")
//          }
//          return Reflect.set(target , key , value) ;
//       }
//    })
// }

// const user = validated({ name: "Ani", age: 20 });
// user.age = 21;
// console.log(user.age);          // 21
// try {
//   user.age = "old";
// } catch (e:any) {
//   console.log(e.name, e.message); // TypeError Invalid age
// }
// console.log(user.age);          // 21
// user.city = "Yerevan";
// console.log(user.city);         // Yerevan