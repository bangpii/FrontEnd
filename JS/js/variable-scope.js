//   "use strict"; Digunakan untuk Mencegah kebiasaan buruk yang diam-diam “dibenarkan” oleh js

/* 

variable Scope
1. Variable Global
2. Variable Local

*/

var a; //variable global

a = 1;

function test() {
  //   "use strict"; Digunakan untuk Mencegah kebiasaan buruk yang diam-diam “dibenarkan” oleh js

  var c = 5; //variable local
  b = 2; // variable global
  console.log(`Apakah a Global : ${"a" in window}`); //global
  console.log(`Apakah b Global : ${"b" in window}`); //global
  console.log(`Apakah c Global : ${"c" in window}`); //local
}

test();

//kalau tidak kita deklarasikan ototmatis si js akan membuat sebuah varible baru bukan local tapi global
