//Object adalah tipe data yang dapat menyimpan Properti dan juga funtion
// var cthObject;

// cthObject = {

//     a : 8,
//     b : 10,
//     //String
//     nama : "Baihaqie Ar Rafi",
//     //Number
//     nomor : 0835434323,
//     //Boolean
//     bool : true,

//     //funtion
//     hitung: function(){
//         return this.a + this.b;
//     }
// };

// console.log(
//   `String\n-----------\n${cthObject.nama}\n\nNumber\n-----------\n${cthObject.nomor}\n\nBoolean\n-----------\n${cthObject.bool} | False\n\nFunction\n-----------\n${cthObject.hitung()}`
// );


/* Terdapat 3 Cara Penulisan Object Js*/

//1 Object Literal
var mhs = {
  nama : "Baihaqie Ar Rafi",
  nim : "2305102031",
  prodi : "Management informatika"
}

//2 Function Declaration : Object
function mi(nama, nim, prodi){
  var mhs = {}
  mhs.nama = nama;
  mhs.nim = nim;
  mhs.prodi = prodi;

  return mhs;
};

//3 Construktor
function Mhs(nama, nim, prodi){
  
  this.nama = nama;
  this.nim = nim;
  this.prodi = prodi;

}

console.log(new Mhs("Baihaqie Ar Rafi", "2305102031", "Management Informatika"));
console.log(
  mi("Baihaqie Ar Rafi", "2305102031", "Management Informatika")
);