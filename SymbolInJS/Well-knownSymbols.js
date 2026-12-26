// =============================================================================

// Task 5

// class BookCollection {
//     Books = []
//     constructor (Books) {
//       this.Books = Books ; 
//     }
//     [Symbol.iterator]() {
//       let Book = this.Books ;
//       let idx = 0 ;
//         return {
//             next() {
//                 if (Book.length > idx) {
//                   return {value:Book[idx++], done: false} ;
//                 } 
//                   return {value:undefined , done: true} ;
//             }
//         }
//     }
// }

// const arr = ["Harry Potter", "Ilon Mask", "The witcher"] ;

// const books = new BookCollection(arr) ;

// console.log([...books]) ;

// console.log(Array.from(books)) ;

// for (let el of books) {
//    console.log(el)
// }

// =============================================================================

// Task 6

// class Product {
//     name
//     price 
//     constructor(name , price) {
//        this.name = name ;
//        this.price = price ;
//     }
//     [Symbol.toPrimitive](hint) {
//        if (hint === "string") {return this.name} ;

//        return this.price;
//     }
// }

// const product = new Product("Keyboard" , 1000) ;

// console.log(String(product)) ;

// console.log(Number(product)) ;

// console.log(product + 100)

// =============================================================================

// Task 7

// class User {
//     get [Symbol.toStringTag]() {
//         return "User" ;
//     }
// }

// class User2 {
//     toStringTag = "User" ;
// }

// console.log(Object.prototype.toString.call(new User()))
// console.log(Object.prototype.toString.call(new User2()))

// =============================================================================

// Task 8


// class EvenNumber {
//     static [Symbol.hasInstance](instance) {
//       return instance % 2 === 0 ;
//     }
// }

// console.log(8 instanceof EvenNumber) // true
// console.log(7 instanceof EvenNumber) // false

// =============================================================================

// Task 9

// const customArray = {
//     0:"Banana",
//     1:"apple",
//     length: 2 ,
//     [Symbol.isConcatSpreadable]:true
// }

// const result1 = ["cake"].concat(customArray);
// console.log(result1, result1.length)

// customArray[Symbol.isConcatSpreadable] = false ;

// const result2 = ["bread"].concat(customArray)
// console.log(result2, result2.length) ;


// =============================================================================

// Task 10

// class WordMatcher {
//     word 
//     constructor (word) {
//       this.word = word ;
//     }
//     [Symbol.match](str) {
//        if (str.includes(this.word)) {
//          return this.word ;
//        } else {
//         return null ;
//        }
//     }
// }


// const matcher = new WordMatcher("hello");
// console.log("hello world".match(matcher));
// console.log("good morning".match(matcher));


