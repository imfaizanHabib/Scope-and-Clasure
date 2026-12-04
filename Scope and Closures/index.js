// Global Scope
/*let appName = "Google Chrome";

function showApp() {
    let appName = "Facebook";
    console.log(appName);
}
showApp(); 
console.log(appName) */

// Local Scope (Function scope)
/*function login() {
    let message = "Welcome back!";
    console.log("Insight the function:",message);
}
login();*/

// Now try to access it outside:
// console.log("Outsight the function:", message);

// Block scope (let & const)
/*let (true) {
    let status = "Active";
}
console.log(status)*/

// The "Lifetime" of a Global variable
/* let userRole = "Admin"; // Global - Lives until the program stop

function checkAccess() {
    console.log(`Access granted to: ${userRole}`); // Can see userRole
}

function logOut() {
    console.log(`${userRole} has logged out`); // Can also see userRole
}

checkAccess()
logOut() */

// Pro Practice Tip:
// Use 1 Global Object

/*const CONFIG = {
    name: "Faizan Habib",
    stack: "MERN",
    status: "Active"
}
console.log(CONFIG.name);
console.log(CONFIG["stack"]);

Object.freeze(CONFIG);

CONFIG.status = "InActive";
console.log(CONFIG['status']);*/

// Look at how let stays trapped inside an if block, while a global variable stays accessible:
/*let userName = "Faizan Habib"; // Global

if (true) {
    let currentProject = "Skill-swap"; // Block local
    console.log(userName); // Work! (Global is visible here)
    console.log(currentProject); // Work! (Inside the block)
}

// console.log(currentProject); // Error! Trapped inside the if statement */

// Think about your iNotebook or Skill-Swap logic. You might have a loop that processes a list of developers:
/*const developer = ["Faizan", "Hussain", "Osman"];

for (let i=0; i < developer.length; i++) {
    let devName = developer[i]; // Trapped in the loop block
    console.log(`Processing: ${devName}`);
}*/

// How Lexical Scope Works - When you define a function inside another function, the inner function "remembers" the environment where it was created.
/*function grandParent() {
    let house = "Family Mansion"
    function parent() {
        // Inner function accessing outer scope
        console.log(`I live in the ${house}`);
        
        function child() {
            // Even deeper access
            console.log(`The ${house} belong to me now`);
        }
        child();
    }
    parent();
}
grandParent();*/

// 3. Why this is the "Secret Sauce" for MERN - Lexical scope is what allows Closures to work. In your Skill-Swap or iNotebook projects, you will often use this pattern in your Express controllers or React hooks:
/*const createCounter = () => {
    let count = 0; // Outer scope Variable

    return function increment() {
        count++; // The inner function "captures" the count variable
        console.log(count);
    };
}

const myCounter = createCounter();
myCounter();
myCounter();*/

// The Anatomy of a Closure
/*function createGreeter(name) {
    let greeting = "Hey";

    // The inner function is a Closure
    return function() {
        console.log(`${greeting}, ${name}!`);
    };
}

const greetFaizan = createGreeter("Faizan");

// CreateGreeter has finished running here...
// but greetFaizan still "remember" the name and greeting!
greetFaizan() // Output: Hey, Faizan */

// Data Privacy (Private Variables)
/*function bankAccount(initialDeposit) {
    let balance = initialDeposit; // Private variable

    return {
        checkBalance: function() {
            console.log(`balance ${balance}`);
        },
        deposit: function(amount) {
            balance += amount;
        },
        withdraw: function(amount) {
            balance -= amount;
        }
    };
}

const myAccount = bankAccount(100);
myAccount.deposit(50);
myAccount.withdraw(100);
myAccount.checkBalance();
// console.log(balance); // Error: Balance is not accessible here*/

function multiplier(factor) {
    return function(number) {
        return number * factor;
    };
    
}

const double = multiplier(2); // Factor is locked as 2
const triple = multiplier(3); // Factor is locked as 3

console.log(double(8));
console.log(triple(8));