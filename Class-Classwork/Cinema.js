class Cinema {
  #name;
  #session;
  constructor(name) {
    this.#name = name ;
    this.#session = [];
  }
  adding(session) {

    if (!(session instanceof Session)) {return false ;}
    if (this.#session.includes(session)) {return false ;}
    
    this.#session.push(session) ;

    return true ;

  }
  searching(title) {

    return this.#session.filter((element) => element.title.trim().toLowerCase() === title.trim().toLowerCase()) ;
  }
  totalRevenue() {
    let total_Price = this.#session.reduce((accumlator , session)  => accumlator + session.Revenue(), 0);

    return total_Price ;

  }
  mostPopularSession() {

  } // es esi chhaskaca vonc anem
}

class Session {
  #price;
  #title;
  #seats;
  constructor(title, price, count) {
    //Marvel, 200, 10

    if (
      !Number.isFinite(count) ||
      !Number.isInteger(count) ||
      count <= 0 ||
      typeof count !== "number"
    ) {
      throw new Error("Seats must be a positive integer");
    }

    if (
      !Number.isFinite(price) ||
      !Number.isInteger(price) ||
      price <= 0 ||
      typeof price !== "number"
    ) {
      throw new Error("Price must be a positive number");
    }

    this.#title = title; // Marvel
    this.#price = price; // 200

    this.#seats = new Array(count).fill(null); // [null, 'John', 'Jane', null, null, null, null]
  }
  get title () {
    return this.#title ;
  }
  get price () {
    return this.#price ;
  }
  get seats () {
    return this.#seats
  }
  booking(seat, customer) {
    if (!Number.isInteger(seat) || seat < 1 || seat > this.#seats.length) {
      return false;
    }
    if (this.#seats[seat - 1] === null) {
      this.#seats[seat - 1] = customer;
      return true;
    }

    return false;
  }
  canceling(seat) {
    if (!Number.isInteger(seat) || seat < 1 || seat > this.#seats.length) {
      return false;
    }

    if (this.#seats[seat - 1] !== null) {
      this.#seats[seat - 1] = null;
      return true;
    }
    return false;
  }
  whoSits(seat) {
    if (!Number.isInteger(seat) || seat < 1 || seat > this.#seats.length) {
      return false;
    }

    return `Who sits ${this.#seats[seat - 1]} Seats ${seat}`;
  }
  getFreeSeats() {
    let freeSeats = this.#seats.map((element, idx) => {
      if (element === null) return idx + 1;
      return 'zbaxvac e'
    });

    return freeSeats;
  }
  Occupancy() {

     let precent = 0 ;
     let total_seats = this.#seats.length ;
     let Occupancy_Seats = this.#seats.reduce((count , seats) => {

        if (seats !== null) {
            return count + 1 ;
        }
        return count ;
     }, 0) ;

      precent = Math.round((Occupancy_Seats / total_seats)* 100) ;

    return `Percent ocupice seats ${precent}%` ;

  }

  Revenue() {

    let Session_Revenue = this.#price ;
    let Occupied_Seats = this.#seats.filter((element) => element !== null).length

    Session_Revenue *= Occupied_Seats ;

    return Session_Revenue ;

  }
}

const cinema  = new Cinema ("Tokyo Revengers") ;

const session = new Session ("Marvel", 170 , 20) ;

const session1 = new Session("The witcher", 150 , 20) ;

const session2 = new Session("Batman", 200 , 30) ;

console.log(session.booking(3, "john"));

console.log(session.whoSits(3));

console.log(session.getFreeSeats());

console.log(session.Occupancy())

console.log(session.Revenue())

console.log(cinema.adding(session1))

console.log(cinema.adding(session2))

console.log(cinema.adding(session1))

console.log(cinema.searching("The witcher")) ;

console.log(cinema.totalRevenue())

console.log(cinema.mostPopularSession())