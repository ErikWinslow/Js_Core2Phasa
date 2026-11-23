// Task 17 

// String.prototype.myCapatilize = function () {

//     let First_Word = this.charAt(0).toUpperCase();

//     let Mnacac_Tarer = this.slice(1).toLowerCase() ;

//     return First_Word + Mnacac_Tarer ;

// }

// console.log("jAVASCRIPT".myCapatilize()) ;

// Task 18

// String.prototype.myReverse = function () {

//     let result = "" ;

//     for (let i = this.length - 1 ; i >= 0 ; --i) {

//         result += this[i]

//     }

//     return result

// }

// console.log("hello".myReverse()) ;

// Task 19 
 
// Number.prototype.isEven = function () {

//     if (this % 2 === 0) {return true} else {return false}

// }
// console.log((4).isEven());

// Task 20



function Counter (start) {

    this.value = start ;

}

Counter.prototype.increment = function () {

    this.value++ ;

    return this;
}

Counter.prototype.decrement = function () {

    this.value-- ;

    return this;
}

Counter.prototype.reset = function () {

    this.value = 0;

    return this;
}

const c = new Counter(5) ;

c.increment().increment().decrement();
console.log(c.value);                                   // 6
console.log(c.reset().value);                           // 0
console.log(Object.keys(c));                            // ["value"]
console.log(c.__proto__ === Counter.prototype);         // true
console.log(new Counter().increment === c.increment);   // true
