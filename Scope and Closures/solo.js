// Global function
let appName = " Google Chrome";

function showApp() {
  let appName = "Instagram";
  console.log(appName);
}
showApp();
console.log(appName);

// Local scope(function scope)

/*function login() {
    let message = "Welcome back!";
    console.log("Inside the function :", message);
}
login();
*/

// Now try it outside
/*function login() {
  let message = "Welcome back!";
  return message;
}

// Now try it outside
let result = login();
console.log("Outside the function :", result);

// Block Scope(let & const)
{
  let status = "Active";

  console.log("Inside block:", status);
}

// Analyze the Code

{
  let username = "Faizan Habib";
  const age = 26;
  console.log("Inside block:", username, age);
}
// console.log(username); username is not defined
// console.log(age); age is not defined

{
  var city = "Lahore";
  let country = "Pakistan";
  console.log("Inside block:", city, country);
}
// console.log(city); city is defined
// console.log(country); country is not defined

let name = "Faizan";
{
  let name = "Habib";
  console.log(name);
}
console.log(name);

// A little harder
let score = 100;

function game() {
  let score = 50;
  {
    let score = 25;
    console.log(score);
  }
  console.log(score);
}
game();

console.log(score);
*/
let x = 10;
function test() {
  let x = 20;

  function inner() {
    console.log(x);
  }

  inner();
}

test();
console.log(x);

// Closure
function outer() {
  let message = "Hello JavaScript";

  function inner() {
    console.log(message);
  }

  return inner;
}

let result = outer();
result();

function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}
let increment = counter();
increment();
increment();
increment();
increment();

function counter() {
  let count = 0;

  return function () {
    count--;
    console.log(count);
  };
}
let decrement = counter();
decrement();
decrement();
decrement();
decrement();
decrement();


function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}
let counter1 = createCounter();
let counter2 = createCounter();
// counter1();
// counter2();
// counter1();
console.log(counter1());
console.log(counter1());
console.log(counter2());
console.log(counter1());
console.log(counter2());

function createUser() {
  let username = "Faizan";

  return {
    getName() {
      return username;
    },

    setName(newname){
      username = newname;
    }
  }
}

let user = createUser();
console.log(user.getName());
user.setName("Habib");
console.log(user.getName());

function createGreeter(name) {
  let greeting = "Hi";

   return function() {
     console.log(`!${greeting}, ${name}`); 
   }
}

let greetFaizan = createGreeter ("Faizan");
greetFaizan();