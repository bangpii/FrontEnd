// Parameter adalah sebuah variable yang di deklarasikan setelah membuat sebuah function di dalam kurung ()

function penjumlah(a, b, c, d) /*Parameter*/ {
  var hasil;
  hasil = a + b + c + d;

  return hasil;
}

function kali(a, b) {
  return a * b;
}

function kurang(a, b) {
  return a - b;
}

function bagi(a, b) {
  return a / b;
}

var hasil_arg;
var total;

hasil_arg = penjumlah(kali(5, 5), kali(5, 5), kali(5, 10), kurang(100, 100)); // Argument
total = bagi(hasil_arg, 2);

console.log(total);

// =============================
function ujicoba() {
  var coba = 0;
  
    for(var i = 0; i < arguments.length ; i++){
        coba = coba + arguments[i];
  }
  return coba;
}

console.log(ujicoba(10, 20, 50));
