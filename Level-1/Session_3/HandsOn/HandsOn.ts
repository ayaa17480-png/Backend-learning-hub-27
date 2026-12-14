/**
 * TypeScript Fundamentals - Async & Callbacks Practice Task
 *
 * Overview:
 * Build small examples to practice Callbacks, Promises, and Async/Await in TypeScript.
 * Follow instructions and implement each part step by step.
 *
 */

// =========================
// Part 1: Callbacks
// =========================
/*
Task:
1. Create a function `greet` that takes a name and a callback function.
2. The callback should log a greeting message with the name.
3. Test it with different names.
4. (Bonus) Make the function execute after 2 seconds.
*/

// Example:

function greet (name: string, callback: (n: string) => void) {
   callback(name);
}

//Test here
greet("Ayah", (name) => {
   console.log(`Hello, Queen ${name}👑`)
})
greet("Ayah bardo", (name) => {
   console.log(`Hello, Queen ${name}👑`)
})

// =========================
// Part 2: Promises
// =========================
/*
Task:
1. Create a function `fetchNumber` that returns a Promise.
2. The promise should resolve with a random number after 1 second.
3. Use .then and .catch to handle success and errors.
*/

// Example:

 function fetchNumber(): Promise<number> {
   let num = -1
   const promise = new Promise<number>((resolve, reject) => {
      setTimeout(() => {
      num = Math.random();

      if(num !== -1) resolve(num);
      else reject(new Error('Failed'));

      }, 1000)
   })
     return promise;
}

fetchNumber().then((data) => {
   console.log(data)
}).catch((error) => {
   console.log(error)
})

// =========================
// Part 3: Async / Await
// =========================
/*
Task:
1. Create an async function `calculateDouble` that:
   - Awaits the result of `fetchNumber`
   - Returns double the number
2. Handle errors using try/catch
3. Call the function and log the result
*/

// Example:

async function calculateDouble() {
   try{
   let x = await fetchNumber();
   return 2*x;
   } catch (err) {
      throw err;
   }
 }
calculateDouble().then((data) => {
   console.log(data);
}).catch((err) => {
   console.log(err)
})

// =========================
// Part 4: Chaining Promises
// =========================
/*
Task:
1. Create two functions that return promises:
   - `addFive(num: number)` resolves with num + 5
   - `multiplyByTwo(num: number)` resolves with num * 2
2. Chain them to get final result
3. Log each step
*/

function addFive(num: number): Promise<number>{
   const promise = new Promise<number>((resolve, reject) => {
      num += 5
      resolve(num)
   })
   return promise
}

function multiplyByTwo(num: number): Promise<number> {
   const promise = new Promise<number>((resolve, reject) => {
      num *= 2
      resolve(num)
   })
   return promise
} 
addFive(1).then((data) => {
   console.log(`Call of addFive method: ${data}`);
   multiplyByTwo(data).then((data) => {
   console.log(`Call of multiplyByTwo method: ${data}`);
})
}).catch((err) => {
   console.error(err);
})

// =========================
// Part 5: Bonus Challenge
// =========================
/*
Task:
1. Create a function `processData` that:
   - Accepts a number
   - Returns a promise
   - Inside the promise:
       - Wait 500ms
       - If number is even, resolve with "Even number: X"
       - If number is odd, reject with "Odd number: X"
2. Call the function with async/await and handle errors
*/
 function processData (num: number): Promise<string> {
   const promise = new Promise<string>((resolve, reject) => {
      setTimeout(() => {
         if (num % 2 == 0) resolve(`Even number: ${num}`);
         else reject(`Odd number: ${num}`)
      }, 500)
   })
   return promise
 }

 async function toCall() {
  await processData(4).then((data) => {
      console.log(data)
   }).catch((err) => {
      console.log(err)
   })
    await processData(3).then((data) => {
      console.log(data)
   }).catch((err) => {
      console.log(err)
   })
 }

 toCall();