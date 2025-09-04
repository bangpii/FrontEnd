//class looping
function loop() {
  var garis = "";

  for (var i = 10; i > 0; i--) {
    garis = garis + "| " + i + " |";
  }
  return garis;
}

//class rekursif
function reksif(a) {
    
  if (a == 0) {
    return "";
  }


  return "| " + a + " |" + reksif(a - 1);
}


console.log("CONTOH LOOPING\n");
console.log("===================================================");
console.log(loop() + "\n");
console.log("===================================================\n\n");

console.log(" CONTOH REKURSIF");
console.log("===================================================");
console.log(reksif(10));
console.log("===================================================");

