// =============================================================================

// Task 11

// class TextReplace {
//     constructor (word , arg) {
//         this.word = word ;
//         this.arg = arg ;
//     }
//     [Symbol.replace](str) {
//         return str.split(this.word).join(this.arg) ;
//     }
// }

// const replacer = new TextReplace("JS", "JavaScript") ;
// console.log("I love JS".replace(replacer));

// =============================================================================

// Task 12

// class CustomSearch {
//     constructor (word) {
//         this.word = word ;
//     }
//     [Symbol.search](str) {
//         return str.indexOf(this.word) ;
//     }
// }

// const search = new CustomSearch("hello");
// console.log("hello world".search(search)); // 0
// console.log("JavaScript".search(search));  // -1

// =============================================================================

// Task 13

// class CustomSpliter {
//     value
//     constructor (value) {
//        this.value = value
//     }
//     [Symbol.split](string) {
//         return string.split(this.value).filter((el) => el !== "") ;
//     }
// }

// console.log("a,,b,c,".split(new CustomSpliter(","))) ;