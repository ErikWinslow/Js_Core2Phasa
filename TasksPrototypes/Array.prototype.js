
// Task 3 

// const callback = (x) => x % 2 === 0 ;

// Array.prototype.myFilter = function (cb)  {

//     let new_arr = [] ;

//     for (let i = 0 ; i < this.length ; i++) {

//         if (cb(this[i], i , this)) {

//             new_arr.push(this[i]);

//         }

//     }

//       return new_arr ;

// }



// console.log([1,2,3,4,6].myFilter(callback));


// Task 4

// const callback = (x) => x > 10 ;

// Array.prototype.myFind = function (cb) {


//     for (let i = 0 ; i < this.length ; ++i) {

//         if (cb(this[i] , i , this)) {

//             return this[i] ;

//         }
//     }

//     return undefined ;


// } 

// console.log([5 , 12 , 8 , 130].myFind(callback)) ;


// Task 5


// const callback = (x) => x > 10 ;

// Array.prototype.myFindIndex = function (cb) {


//     for (let i = 0 ; i < this.length ; ++i) {

//         if (cb(this[i] , i , this)) {

//             return i ;

//         }
//     }

//     return -1 ;


// } 

// console.log([5 , 12 , 8 , 130].myFindIndex(callback)) ;


// Task 6

// const callback = (x) => x % 2 === 0 ;

// Array.prototype.mySome = function (cb)  {

//     for (let i = 0 ; i < this.length ; ++i) {

//         if (cb(this[i] , i , this)) {

//             return true ;

//         }

//     }

//     return false ;


// }

// console.log ([].mySome(callback)) ;



// Task 7

// const callback = (x) => x % 2 === 0 ;


// Array.prototype.myEvery = function (cb) {

//     for (let i = 0 ; i < this.length ; ++i) {

//         if (!cb(this[i] , i , this)) {
//             return false
//         }

//     }

//     return true ;

// }

// console.log([2,4,6].myEvery(callback)) ;

// Task 8


// Array.prototype.myIncludes = function (value) {
//     let isNan = value ?? false;

//     for (let i = 0 ; i < this.length ; ++i) {

//         if(isNan){
         
//             if(this[i] !== undefined && Number.isNaN(this[i])) return true;
        
//         }

//         if (value ===  this[i]) {

//             return true ;

//         }

//     }

//     return false ;

// }

// console.log([1,NaN].myIncludes(callback)) ;


// Task 9

// Array.prototype.myIndexOf = function(value , fromIndex) {

//   if (!fromIndex) {

//     for (let i = 0 ; i < this.length ; ++i) {

//         if (value  === this[i]) {
//             return i ;
//         }
//     }

//     return -1 ;

//   } else {

//     for (let i = fromIndex ; i < this.length ; ++i) {

//         if (value  === this[i]) {
//             return i ;
//         }

//     }

//     return -1 ;
//   }


// }

// console.log(["a", "b", "c", "b"].myIndexOf("b"));
// console.log(["a", "b", "c", "b"].myIndexOf("b", 2));
// console.log(["a"].myIndexOf("z"));

// Task 10


// Array.prototype.myJoin = function (separator) {

//   let string = "" ;

//    if (this.length === 0) return string ;

//    for (let i = 0 ; i < this.length ; ++i) {

//     if (i > 0) { if (separator === undefined) {string += ","} else {string += separator} } ;

//      if (this[i] === undefined || this[i] === null) {string += "";} else {string += this[i]}
//    }

//    return string ;

// }

// console.log([1, 2, 3].myJoin());

// console.log(["I", "love", "JS"].myJoin(" "));

// console.log(["a", "b"].myJoin("")); 


// Task 11

// Array.prototype.myAt = function(index) {

//     if (index === undefined) {return "You did not pass an argument to the at() function."} ;

//     if (index < 0) {
    
//         index = index + this.length;

//         for (let i = this.length - 1 ; i < this.length ; --i) {
//             if (index === i) {
//                 return this[i] ;
//             }
//         }

//     } else {

//         for (let i = 0 ; i < this.length ; ++i) {
//             if (index === i) {
//                 return this[i] ;
//             }
//         }
//     }


// }

// console.log([10, 20, 30].myAt(0));    // 10
// console.log([10, 20, 30].myAt(-1));   // 30
// console.log([10, 20, 30].myAt(5));    // undefined


// Task 12


// Array.prototype.myPush = function (...items) {

//     if (!items.length) {return this.length} ;

//     let stratIndex = this.length ;

//     for (let j = 0; j < items.length ; ++j) {

//       this[stratIndex + j] = items[j]

//     }

//     return this.length

// }

// const arr = [1,2] ;
// console.log(arr.myPush(3, 4)) ;
// console.log(arr);

// es vobshe uzumey ciklov aney bayc kardaci haskaca vor splice-@ arden cikla 

// heto eli man eka haskaca vor splieceov chestni chilni dra hamar ogtagorceci cikl :(

// Task 13


// Array.prototype.myReverse = function() {

//     for (let i = this.length - 1 , j = 0; i > j ; --i , j++) {
//         let tmp = this[i] ;
//          this[i] = this[j] ;
//          this[j] = tmp ;
//     }

//     return this ;
// }

// const arr = [1,2,3,4] ;

// console.log(arr.myReverse()) ;

// console.log(arr) ;

// Task 14

// Array.prototype.mySlice = function (start , end) {

//     let new_arr = [] ;

//     if (start === undefined) start = 0 ;

//     if (end === undefined) end = this.length ;

//       for (let i = start; i  <  end ; ++i) {

//           new_arr.push(this[i]) ;

//       }

//       return new_arr ;
// }

// const nums = [10, 20, 30, 40, 50];

// console.log(nums.mySlice(2)) ;

// Task 15

// Array.prototype.myReduce =  function (callback , initialValue) {

//     let acc = initialValue;

//     for (let i = 0 ; i < this.length ; ++i) {

//         acc = callback(acc, this[i] , i , this) ;

//       }
    
//       return acc

// }

// console.log([1,2,3,4].myReduce((acc , x) => acc + x , 0)) ;

// Task 16

// Array.prototype.myFlat  = function () {

//     let new_arr =[] ; 

//       for (let i = 0 ; i < this.length ; ++i) {

//          if (Array.isArray(this[i])) {

//             new_arr.push(...this[i]) ;
//          } else {
//             new_arr.push(this[i]) ;
//          }

//       }

//       return new_arr ;

// }
// // chishtn asac miqich ai-em ogtagorcel qani vor Array.isArray stugelu zevi masin chgitey

// console.log([1, [2,3], [4, [5]], 6].myFlat()) ;

