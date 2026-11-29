class Drink {
    #name
    #price
    constructor (name , price) {
        if (new.target === "Drink") throw new Error("Drink is an abstract class") ;    
        this.#name = name ;
        this.#price  = price ;
    }
    getPrice () {throw new Error ("must be implemented")}

    getIngredients () {throw new Error ("must be implemented")}
}

class Esspresso extends Drink{
    constructor () {
        super("Espresso", 800)
    }

    getPrice () {return 800}

    getIngredients () {return {water: 50 , coffee: 18 , milk:0}};
}

class Americano extends Drink {
    constructor () {
        super("Americano" , 1000) ;
    }

    getPrice () {return 1000}

    getIngredients () {return {water: 200, coffee: 18, milk:0}};
}

class Latte extends Drink{
    constructor () {
        super ("Latte", 1200) ;
    }

    getPrice () {return 1200} ;

    getIngredients () {return {milk : 150 , coffee:18, water:50}}
}

class CoffeeMachine {
    #water
    #coffee
    #earnings = 0 ;
    #milk
    constructor (water , milk , coffee , earnings) {
       this.#coffee = coffee ;
       this.#water = water ;
       this.#earnings = earnings ;
       this.#milk = milk 
    }
    canMake (drink) {

        if (!drink instanceof Drink) throw new Error("") ;

        if (typeof drink !== "object") { return null}
      
        let need = drink.getIngredients() ;

        let price  =  drink.getPrice() ;

        if (this.#water >= need.water && this.#coffee >= need.coffee && this.#milk >= need.milk) {return true ;} else {return false}
        
    } 
}

const cm = new CoffeeMachine(1000 , 200 , 150) ;

cm.canMake(new Esspresso()) ;