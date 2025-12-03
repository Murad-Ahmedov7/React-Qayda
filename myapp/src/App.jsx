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




// 2️⃣ Async (Asynchronous) qaydalar

// Əməliyyatlar bloklamadan paralel işləyə bilər.

// async funksiyanın içində await istifadə oluna bilər.

// await yalnız funksiyanın içini bloklayır, amma proqramın qalan hissəsi işləməyə davam edir.

// Uzun əməliyyatlarda proqram cavabsız qalmır, digər işlər paralel aparılır.

// Kod nümunəsi:

// console.log("1");

// async function fetchData() {
//   console.log("2 - Fetch başladı");
//   let response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
//   let data = await response.json();
//   console.log("3 - Fetch bitdi", data);
// }

// fetchData();
// console.log("4 - Bu fetch bitmədən yazıldı");


// Çıxış (təxmini):

// 1
// 2 - Fetch başladı
// 4 - Bu fetch bitmədən yazıldı
// 3 - Fetch bitdi { ... }

// Görürsən ki, fetch bitmədən proqram davam edir (4 çap olunur).

// Amma fetchData içindəki console.log("3 ...") yalnız fetch bitəndən sonra işə düşür.



// Server 1 → 1–10 arasında random ədəd, 2 saniyə gecikmə
function server1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const num = Math.floor(Math.random() * 10) + 1;
      console.log("Server 1:", num);
      resolve(num);
    }, 2000);
  });
}

// Server 2 → 1–10 arasında random ədəd, 3 saniyə gecikmə
function server2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const num = Math.floor(Math.random() * 10) + 1;
      console.log("Server 2:", num);
      resolve(num);
    }, 3000);
  });
}

// Server 3 → 1–10 arasında random ədəd, 1 saniyə gecikmə
 


const result=async()=>{
  const num1=await server1()
  const num2=await server2()
  const num3=await server3()
  console.log("Cəm:", num1 + num2 + num3);

}

result();
console.log("Bu mesaj fetch bitmədən yazılacaq");



// Bəli, düz başa düşdün! 😄

// Tam olaraq belədir:

// Serverə sorğu atanda cavab dərhal gəlmir, çünki:

// Data böyük ola bilər.

// İnternet yavaşdır və ya paketlər itə bilər.

// Server yüklüdür və cavab gecikə bilər.

// Əgər biz synchronous (bloklayan) üsuldan istifadə etsək:

// Proqram donacaq, UI işləməyəcək, istifadəçi gözləməli olacaq.

// Async/await istifadə etməklə:

// Sorğunu göndəririk və cavabı gözləyirik (await), amma proqramın qalan hissəsi işləməyə davam edir.

// İstifadəçi interfeysi cavabdeh qalır və digər əməliyyatlar paralel gedə bilir.

// 💡 Sadə analogiya:

// Dostuna mesaj atırsan və cavabı gözləyirsən (await)

// Amma eyni vaxtda musiqi dinləyə, digər işləri görə bilirsən (proqramın qalan hissəsi bloklanmır)

// Yəni async + await-in məqsədi məhz server cavabının gecikməsinə hazırlıqlı olmaq və proqramı donmadan işlətməkdir.



// Server → məlumat saxlayan və işləyən yer

// API → serverə sorğu göndərmək üçün “qapı”

// Müştəri → sorğu göndərir, cavab alır


//EndPoint nedir??



// Funksiya:
// function server3() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const num = Math.floor(Math.random() * 10) + 1;
//       console.log("Server 3:", num);
//       resolve(num);
//     }, 1000);
//   });
// }

// 1️⃣ new Promise(...) nə edir?

// Promise → JavaScript-də gələcəkdə tamamlanacaq əməliyyatı təmsil edən obyektdir.

// Promise üç vəziyyətdə ola bilər:

// Pending (gözləyir) → əməliyyat hələ bitməyib

// Resolved (uğurla tamamlandı) → əməliyyat uğurla tamamlandı

// Rejected (səhv oldu) → əməliyyat səhv ilə bitdi

// Burada new Promise yaratmaqla biz fetch-in təbiətini təqlid edirik: fetch də Promise qaytarır, çünki cavab dərhal gəlmir.

// 2️⃣ setTimeout(...) nə edir?

// setTimeout → müəyyən vaxtdan sonra bir əmri icra edir.

// Misalda 1000 millisaniyə (1 saniyə) gecikmə var.

// Bu simulyasiya edir ki, server cavabı dərhal gəlmir, fetch də həmişə bir az gecikir (internet və server səbəbi ilə).

// 3️⃣ Math.floor(Math.random() * 10) + 1

// Bu hissə → 1–10 arasında random ədəd yaradır, yəni serverdən gələcək məlumatın “məzmununu” təqlid edir.

// Real fetch API cavabında isə server JSON və ya digər məlumat göndərir.

// 4️⃣ resolve(num)

// Promise tamamlananda resolve çağırılır və nəticə (num) await ilə alınmağa hazır olur.

// Misal:

// async function getNum() {
//   const n = await server3();
//   console.log("Nəticə:", n);
// }

// getNum();


// Burada await → server3 bitənə qədər gözləyir, sonra nəticəni alır.





//#region useState Hook

// 🔹 Sual: Niyə biz adi dəyişənlə (let, const) UI-ni avtomatik yeniləyə bilmirik?

// React UI-ni yalnız state və props dəyişdikdə yeniləyir

// Adi dəyişənlər (let, const) React tərəfindən izlənilmir

// Ona görə adi dəyişəni dəyişdirsən belə, React komponenti yenidən render etmir → UI dəyişmir

//Bu problemin helli useState isletmekdir.



// 🔹 1️⃣ setState “əsasən asinxron işləyir”

// setState dəyişiklik dərhal state-ə tətbiq etmir, React onu batch edib render zamanı tətbiq edir.

// Yəni əgər dərhal console.log(count) yazsan, əvvəlki dəyəri görəcəksən, yeni dəyəri yox:

// const [count, setCount] = useState(0);

// const increment = () => {
//   setCount(count + 1);
//   console.log(count); // hələ də 0 görəcəksən
// };


// React burada state update-i planlayır, amma dərhal tətbiq etmir → buna görə “async kimi davranır”

// 🔹 2️⃣ Niyə “async” deyil əslində?

// setState Promise qaytarmır

// Ona görə JS await setCount(...) işləməz

// Sadəcə React state update-i asinxron batch olunur → UI render zamanı tətbiq edilir

// 🔹 3️⃣ setState-in düzgün istifadəsi

// Əgər əvvəlki state-dən asılı olursansa, callback funksiyası istifadə et:

// setCount(prevCount => prevCount + 1);


// prevCount → React-in son saxladığı state

// Bu üsul async batch render ilə uyğundur və səhvləri aradan qaldırır




// 🔹 Batching nədir?(Bunu bir de derin arasdir. ve daha cetin kod numunlerinde bax)

// Batching = birdən çox setState əməliyyatını bir yerdə toplamaq və tək renderdə tətbiq etmək.

// React-da state update-ləri (setState / useState) dərhal UI-yə tətbiq olunmur.

// Əgər bir neçə setState çağırışı varsa, React onları batch edir → tək renderdə bütün dəyişiklikləri tətbiq edir.

// Məqsəd: performansı artırmaq, artıq render-lərin qarşısını almaq.

// 🔹 Sadə misal
// const increment = () => {
//   setCount(prev => prev + 1);
//   setCount(prev => prev + 2);
//   setCount(prev => prev + 3);
// };


// React bütün setCount çağırışlarını batch edir

// Komponent yalnız bir dəfə render olunur

// Son state → prev + 6 (1+2+3)

// 🔹 Batching olmadan (təxmin)
// setCount(count + 1);
// setCount(count + 2);
// setCount(count + 3);


// Əgər batch olmasa → hər setState ayrı render yaradır

// UI üç dəfə yenilənir → performans azalır

// Batch-lənmiş React isə hamısını bir yerdə tətbiq edir → yalnız tək render

// 🔹 Niyə prev istifadə olunur?

// Batch edildiyi üçün bir neçə setState hələ son state-i görmədən işləyir

// Əvvəlki state-dən asılı əməliyyatlarda prev callback funksiyası istifadə etmək lazımdır:

// setCount(prev => prev + 1);
// setCount(prev => prev + 1);


// Hər çağırış prev-dən başlanır, düzgün nəticə alınır

// 🔹 Xülasə
// Nöqtə	İzah
// Batching	Bir neçə state update-in tək renderdə birləşdirilməsi
// Məqsəd	Performansı artırmaq, lazımsız render-ləri önləmək
// Prev istifadə	Batch-lənmiş setState-lərdə əvvəlki state-dən asılı əməliyyatlarda doğru nəticə üçün vacibdir

// İstəsən mən bunu vizual nümunə + UI nəticəsi ilə göstərim, ki, batch zamanı setState-lərin necə işlədiyini gözlə görə biləsən.

// Bunu edim?

// You said:
// bu setstateler ferqli de ola biler de 
// ChatGPT said:

// Bəli, setState-lər fərqli state-lərə də ola bilər və batching hələ də işləyir. Gəlin bunu izah edim.

// 🔹 Misal: 3 fərqli state
// const [count, setCount] = useState(0);
// const [likes, setLikes] = useState(0);
// const [views, setViews] = useState(0);

// const updateAll = () => {
//   setCount(prev => prev + 1);
//   setLikes(prev => prev + 2);
//   setViews(prev => prev + 3);
// };

// 🔹 Nə baş verir

// updateAll çağırılır

// React hamısını batch edir → bütün state-lər bir yerdə tətbiq olunur

// Komponent yalnız bir dəfə render olunur

// Son nəticə:

// count = əvvəlki count + 1

// likes = əvvəlki likes + 2

// views = əvvəlki views + 3

// 🔹 Vacib məqamlar

// Batch tək state-lər üçün deyil, fərqli state-lər üçün də işləyir

// Hər state update callback ilə (prev) istifadə olunarsa, nəticə doğru və predictable olur

// UI yalnız bir dəfə yenilənir, performans itmir

// 🔹 Qısaca

// ✅ React-da batching hər bir state update üçün işləyir, eyni komponentdə fərqli state-lər olsa da
// ✅ Əvvəlki dəyərdən asılı update-lərdə prev callback istifadə etmək vacibdir




// 🔹 React-da event loop və batching

// React-da batching prinsipi belə işləyir:

// Bir event (məsələn, onClick, onChange) baş verir

// Bu event daxilində bir neçə setState çağırılır

// React hamısını bir yerdə toplayır (batch) → tək render

// Event tamamlanandan sonra React render edir

// 🔹 Misal
// const handleClick = () => {
//   setCount(prev => prev + 1);
//   setLikes(prev => prev + 2);
//   setViews(prev => prev + 3);
// };


// handleClick → eyni call stack / eyni event loop task

// React batch edir → tək renderdə count, likes və views yenilənir


//Oz pryektimde batchingi tap


// 🔹 Niyə prev istifadə olunur?

// Batching zamanı düzgün nəticə üçün

// Əvvəlki state-dən asılı əməliyyatlarda etibarlı

// Asinxron update-lərdə son state-i görmək üçün

// 🔹 Qısa qayda

// Əgər setState əvvəlki state-dən asılıdırsa → həmişə prev istifadə et
// Əks halda → prev lazım deyil, sadəcə sabit dəyər verə bilərsən


// 1️⃣ Batching zamanı düzgün nəticə üçün prev → Bir neçə setState eyni event daxilində çağırıldıqda hər biri əvvəlki nəticəyə əsaslanır və düzgün son nəticə verir.

// 2️⃣ Əvvəlki state-dən asılı əməliyyatlarda etibarlı → Əgər yeni dəyər köhnə dəyərə bağlıdırsa, prev callback həmişə son state-i oxuyur, səhv çıxmaz.

// 3️⃣ Asinxron update-lərdə son state-i görmək üçün → setState dərhal tətbiq olunmadığından, console.log və ya başqa əməliyyatda köhnə dəyəri göstərir; prev callback istifadə olunarsa həmişə aktual state-i alırsan.


// await → Promise-in nəticəsini gələcəkdə dərhal ala bilərsən. Funksiya həmin sətirdə dayanır, sonra dəyəri alır.

// setState → React state-i saxlayır, amma yeni dəyər render zamanı tətbiq olunur, yəni dərhal qaytarılmır. Kod növbəti sətirə keçir, yeni state hələ mövcud deyil.

// Qısaca:

// await fetch(...) → dəyər Promise bitən kimi dərhal mövcuddur.

// setState(newValue) → dəyər dərhal UI-yə tətbiq olunmur, React render planlayır.


//hemcinin setState promise qaytarmir.

//#endregion


//#region Rest and spread operator 

// 1️⃣ Spread operatoru (...)

// Məqsəd: Mövcud array və ya obyektin elementlərini "ayrı-ayrı" açmaq.
// İstifadə yeri: Əlavə etmək, kopyalamaq, birləşdirmək üçün.

// Misallar:

// Array ilə:
// const arr1 = [1, 2, 3];
// const arr2 = [0, ...arr1, 4];  // arr2 = [0, 1, 2, 3, 4]

// Object ilə:
// const obj1 = { a: 1, b: 2 };
// const obj2 = { ...obj1, c: 3 };  // obj2 = { a: 1, b: 2, c: 3 }


// Əsas məqam: Spread mövcud elementləri "ayrılı şəkildə" digər array/obyektə əlavə edir.

// 2️⃣ Rest operatoru (...)

// Məqsəd: Qalan elementləri yığmaq üçün istifadə olunur.
// İstifadə yeri: Funksiya parametrlərində və destructuring zamanı.

// Misallar:

// Funksiya parametri ilə:
// function sum(...numbers) {
//   return numbers.reduce((a, b) => a + b, 0);
// }

// sum(1, 2, 3, 4); // numbers = [1, 2, 3, 4], nəticə = 10

// Array destructuring ilə:
// const [first, ...rest] = [1, 2, 3, 4];
// console.log(first); // 1
// console.log(rest);  // [2, 3, 4]

// Object destructuring ilə:
// const { a, ...others } = { a: 1, b: 2, c: 3 };
// console.log(a);      // 1
// console.log(others); // { b: 2, c: 3 }


// Əsas məqam: Rest operatoru qalan elementləri yığır və onları array və ya object şəklində saxlayır.

// ✅ Qısa xülasə:

// Operator	Nə edir	İstifadə
// Spread (...)	Array/obyekti açır	Birləşdirmək, kopyalamaq, elementləri ayırmaq
// Rest (...)	Qalan elementləri yığır	Funksiya parametrləri, destructuring

// Əgər istəyirsənsə, mən sənə bir diaqramla vizual olaraq göstərə bilərəm ki, spread və rest arasındakı fərq gözlə görünən olsun.

// Bunu göstərim?

// You said:
// function sum(...numbers) {
//   return numbers.reduce((a, b) => a + b, 0);
// }

// sum(1, 2, 3, 4); // numbers = [1, 2, 3, 4], nəticə = 10 bu catmadi e mene
// ChatGPT said:

// Yaxşı, gəlin bunu addım-addım izah edək, çünki buradakı qarışıqlıq rest operator ilə array anlayışında olur.

// 1️⃣ Funksiya parametri: ...numbers
// function sum(...numbers) {
//   return numbers.reduce((a, b) => a + b, 0);
// }


// ...numbers burda rest operatorudur.

// Bu o deməkdir ki, funksiyaya istənilən sayda arqument göndərə bilərsən və hamısı bir array kimi numbers dəyişəninə yığılır.

// Məsələn:

// sum(1, 2, 3, 4);


// numbers array olacaq: [1, 2, 3, 4]
//#endregion