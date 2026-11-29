// Task 1. Closure: bank account

function createAccount(owner, initial) {
    // TODO: validate initial

    // TODO: private state

    // TODO: private function isValid(amount)

    return {
        deposit(amount) {
            // TODO

        },
        withdraw(amount) {
            // TODO

            return true;
        },
        getBalance() {
            // TODO


        },
        getOwner() {
            // TODO


        },
        getHistory() {
            // TODO

        },
    };
}

const acc = createAccount("Alice", 100);

console.log(acc.deposit(50));        // true
console.log(acc.deposit(-10));       // false
console.log(acc.deposit("20"));      // false
console.log(acc.withdraw(500));      // false
console.log(acc.withdraw(30));       // true
console.log(acc.getBalance());       // 120
console.log(acc.getOwner());         // Alice
console.log(Object.keys(acc));       // [ 'deposit', 'withdraw', 'getBalance', 'getOwner', 'getHistory' ]

acc.balance = 1000000;
console.log(acc.getBalance());       // 120

const history = acc.getHistory();
history.push("deposit:999");
console.log(acc.getHistory());       // [ 'deposit:50', 'withdraw:30' ]

const acc2 = createAccount("Bob", 0);
console.log(acc2.getBalance());      // 0
console.log(acc.deposit === acc2.deposit); // false

try {
    createAccount("Eve", -5);
} catch (e) {
    console.log(e.name, e.message);  // RangeError Initial balance must be >= 0
}
