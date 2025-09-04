// User-Defined Function

// Deklarasi Function
function penjumlahan(a, b) {
  //function penjumlahan dengan parameter a dan b
  var hasil;

  hasil = a + b; // asigment

  return `${hasil}`; //nilai kembalian hasil
}

// Panggil Function
console.log(penjumlahan(5, 5));

console.clear();

// Function ada 2

/*
    1. Declaration Function
    2. Expression Function
*/

// contoh Declaration Function
function inputnama() {
  var nama;

  nama = prompt("Input Nama Anda");

  return nama;
}

// contoh Declaration Function Parameter
function test1(hari) {
  if (hari == 1) {
    return "Senin";
  } else {
    return "Babi";
  }
}

//contoh Function Expression
var tanggal = function () {
  hasiltanggal = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return hasiltanggal;
};

console.log(tanggal());

//contoh Function Expression Argumen
let timeIndo = function () {

    var waktu;
    
  waktu = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return waktu;
};

var inputDay = function () {
  var tanggalSekarang;

  tanggalSekarang = prompt("Input Tanggal Sekarang");

  return tanggalSekarang;
};

var hasil = function (sekarangJam) {
  if (sekarangJam == tanggal()) {
    return `Sekarang Jam : ${timeIndo()}`;
  } else {
    return "Eror...";
  }
};

var user;

user = inputDay();
console.log(hasil(user));
