import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <>

    </>
  )
}

export default App




// 🟦 1) “async – makes a function return a promise”
// ✔ Tərcümə:

// async — funksiyanı Promise qaytaran funksiyaya çevirir.

// ✔ Sadə izah:

// Sən bir funksiyanın əvvəlində async yazanda:

// async function test() {}


// React, JS və bütün sistem bilir ki:

// ➡️ Bu funksiya həmişə Promise qaytaracaq.

// Hətta sən heç nə yazmasan belə:

// async function test() {
//   return 5;
// }


// Bu avtomatik olaraq buna çevrilir:

// function test() {
//   return Promise.resolve(5);
// }


// Yəni async = “bu funksiya Promise-dir”.

// 🟩 2) “await – makes an async function wait for a promise”
// ✔ Tərcümə:

// await — async funksiyanın Promise-in bitməsini gözləməsinə səbəb olur.

// ✔ Sadə izah:

// Sən async funksiyanın içində await yazanda:

// await fetch("api-url");


// Demək istəyirsən ki:

// ➡️ “Bu Promise hazır olana qədər burda dayan, sonra davam et”.

// Ancaq bu gözləmə yalnız həmin async funksiyanın içində olur, bütün proqramı dayandırmır.




// 🔵 Promise nədir?

// Promise = gələcəkdə hazır olacaq nəticəni təmsil edən obyekt.

// Yəni Promise sənə deyir:

// “Mən nəticəni indi verə bilmirəm, amma gələcəkdə verəcəyəm.”




// 1️⃣ Sync (Synchronous) qaydalar

// Əməliyyatlar ardıcıl işləyir.

// Növbəti əməliyyat öncəki bitməyincə başlamır.

// Uzun əməliyyat varsa, proqram bloklanır (donur).

// Sadə və başa düşüləndir, amma böyük və uzun əməliyyatlarda proqram cavabsız qala bilər.

