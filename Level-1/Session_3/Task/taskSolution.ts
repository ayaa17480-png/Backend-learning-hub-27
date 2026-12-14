/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version

function cookRice() {
   console.log('Rice starting...')

   for(let i = 0; i <= 100000; i++) {

   }
    console.log('Rice done!')
}

// Non-blocking version

function cookRiceAsync() {
   console.log('Rice starting...')
   
   setTimeout(() => {
      for(let i = 0; i <= 10000; i++) {}
       console.log('Rice done!')
   }, 1000)
} 

cookRice();
console.log("Am Farouk yells at the next customer")
cookRiceAsync();
console.log("Am Farouk yells at the next customer")

// the non blocking one om fatouk will keep yelling because the for loop won't stop her
// as it's gonna take time so, the compile kinda ignore (temporary) it for a sec, execute the other quicker
// lines after then get back to it. meanwhile the blocking version mamy farouk will be 
// stopped by the insane for loop


// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

function orderRice(callback: (meg: string) => void) {
   console.log('Calling the rice supplier...')
   setTimeout(() => {
      callback("Rice delivered!")
   }, 1000)
}

orderRice((message) => {
   console.log(message);
})
console.log("Am Farouk keeps serving customers while waiting");





// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

const koshariOrder= new Promise ((resolve, reject) => {
   setTimeout(() => {
      resolve("Order ready! 🍝");
   }, 2000)
}).then((data) => {
   console.log(data)
}).catch((err) => {
   console.log(err)
})




// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice():Promise<string> {
   const promise = new Promise<string>((res, rej) => {
      setTimeout(() => {
      res("Rice ready");
   }, 2000)
   })
   return promise;
}

function getChickpeas(rice: string):Promise<string> {
   const promise = new Promise<string>((res, rej) => {
      setTimeout(() => {
      res(`Chickpeas ready, rice was: ${rice}`);
   }, 2000)
   })
   return promise;
}

function getSauce(chickpeas: string):Promise<string> {
   const promise = new Promise<string>((res, rej) => {
      setTimeout(() => {
      res(`Sauce added, previous: ${chickpeas}`);
   }, 2000)
   })
   return promise;
}

getRice()
  .then((rice) => getChickpeas(rice))
  .then((chickpeas) => getSauce(chickpeas))
  .then((order) => console.log(order))
  .catch((error) => console.log(error));

// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

async function makeKoshari() {
   try {
      const rice = await getRice();
      const chickpeas = await getChickpeas(rice);
      const sause = await getSauce(chickpeas);
      console.log(rice)
      console.log(chickpeas)
      console.log(sause)

   } catch(err) {
       console.log(err);
   }
}