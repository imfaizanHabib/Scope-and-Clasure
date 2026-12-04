// Global Scope
let appName = 'Google Chrome';

function showApp() {
    let appName = 'Facebook';
    console.log(appName);
}

showApp();
console.log(appName);

// Local scope (Function scope)
let message = 'Welcome back!';

function login() {
    // let message = 'Welcome back!';
    // console.log("Inside the function:", message);
}
login();

// Now try to access it outside 
console.log('Outside the function:', message);

// The "Lifetime" of a Global variable
let userRole = 'Faizan Habib';
function checkAccess() {
    console.log(`Access granted to ${userRole}.`);
}
checkAccess();

function logedOut() {
    console.log(`${userRole} has logged out`);
}
logedOut();

// Use Global Object
const CONFIG = {
    name: 'Faizan Habib',
    role: 'MERN',
    status: 'Active'
}

console.log(CONFIG);
console.log(CONFIG.name);
console.log(CONFIG.role);

Object.freeze(CONFIG);
CONFIG.status = 'InActive';
console.log(CONFIG.status);

// Look at how let stays trapped inside an if block, while a global variable stays accessible:
let user = "Faizan Habib";

let currentProject = "myBookApp";
if (true) {
    let currentProject = "myBookApp";
    console.log(user);
    console.log(currentProject);
}
console.log(currentProject);

// Think about your iNotebook or Skill-Swap logic. You might have a loop that processes a list of developers:
const dev = ['Faizan Habib', 'Hussain Zaidi', 'Hasssan Shehbaz', 'Osman Qureshi'];

for (let i = 0; i< dev.length; i++) {
    let Dev = dev[i]; // trapped in the loop block 
    console.log(`Processing: ${dev}`);
}

// How Lexical Scope Works - When you define a function inside another function, the inner function "remembers" the environment where it was created.
function grandParent() {
    let house = "Family Mension";
    function parent() {
        // Inner function accessing outer scope
        console.log(`I live in a ${house}`);

        function child() {
            // Even deeper access
            console.log(`The ${house} belongs to me now.`);
            console.log(`I am belongs to ${house} now.`);
        }
        child();
    }
    parent();
}
grandParent();

// 3. Why this is the "Secret Sauce" for MERN - Lexical scope is what allows Closures to work. In your Skill-Swap or iNotebook projects, you will often use this pattern in your Express controllers or React hooks:
const createCounter = () => {
    let counter = 0;

    return function increment() {
        counter++;
        console.log(counter);
    } 
}

const myCounter = createCounter();
myCounter();
myCounter();
myCounter();
myCounter();
myCounter();
myCounter();
myCounter();

// the Anatomy of a closure
function createGreeter(name) {
    let greeting = 'Hey';

    return function() {
        console.log(`${greeting}, ${name}`)
    }
}

const greetFaizan = createGreeter("Faizan");

// CreateGreeter has finished running here...
// but greetFaizan still "remember" the name and greeting!
greetFaizan();

// Data Privacy (Private variables)
function bankAccount(InitialDeposit) {
    let balance = InitialDeposit; // Private data

    return {
        checkBalance: function() {
            console.log(`balance: ${balance}`);
        },

        deposit: function(amount) {
            balance += amount;
        },

        withdraw: function(amount) {
            balance -= amount;
        }
    }
}

const myAccount = bankAccount(100);
myAccount.deposit(100000);
myAccount.withdraw(20000);
myAccount.checkBalance();
// console.log(balance);

function multiplier(factor) {
    return function(number) {
        return number * factor;
    }
}

const double = multiplier(5);
const triple = multiplier(2);

console.log(double(5));
console.log(triple(2));