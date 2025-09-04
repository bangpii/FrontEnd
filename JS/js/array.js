// Array : Index 0

//               0        1        2
// var makanan = ["Ayam", "Babi", "kontol"];
// console.log(makanan.join("\n- "));

// var test;

// test = ["Babi", 2, true];

// for(var loop = 0 ; loop < test.length ; loop++){
//     console.log(test[loop]);
// }

//Mathod Array
//              0                       1                       2
let nama = ["Baihaqie Ar Rafi", "Rahima Maisarah Ritonga", "Juniar Lubis"];

//join
//join digunakan untuk mengubah value array dari object ke string
//contoh : nama_array.join();
console.log("Mathod Join\n------------\n" + nama.join(" | ") + "\n\n");

//Push
//push digunakan untuk memasukkan nilai dari sebelah kanan array
//contoh : nama_array.push(nama Value, nama Value, . ....);
nama.push("Yuri Amanda", 50);
console.log("Mathod Push\n------------\n" + nama.join(" | ") + "\n\n");

//pop
//pop digunakan untuk menghapus nilai dari sebelah kanan array
//contoh : nama_array.pop();
nama.pop();
nama.pop();
console.log("Mathod Pop\n------------\n" + nama.join(" | ") + "\n\n");

//Unshift
//Unshift sendiri berfunggsi untuk memasukkan nilai dari sebelah kiri array
//contoh : nama_array.unshift(value1, value2, . .....);
nama.unshift(100, 300);
console.log("Mathod Unshift\n------------\n" + nama.join(" | ") + "\n\n");

//Shift
//shift berfungsi untuk menghapus nilai dari sebelah kiri array
//contoh : nama_array.shift();
nama.shift();
nama.shift();
console.log("Mathod Shift\n------------\n" + nama.join(" | ") + "\n\n");

//splice
//splice berfungsi untuk menambahkan nilai dari index manapun di array
//contoh : nama_array.splice(no_index, hapus_noIndex, value1, value2, .....)
nama.splice(1, 0, "9000");
//menambahkan value "9000" di index 1 dan tidak ada yang dihapus
console.log("Mathod Splice Tambah\n------------\n" + nama.join(" | ") + "\n\n");
nama.splice(1, 1);
//menghapus value dari index 1 ke index 1 : 90000
console.log("Mathod Splice Kurang\n------------\n" + nama.join(" | ") + "\n\n");


//Slice 
//Slice berfungsi untuk menampilkan value di index berapa aja yang diinginkan di array
//contoh : nama_array.slice(index awal, index akhir);
var nama2 = nama.slice(0, 2);
//manmpilkan value array dari index ke 0 sampai 1
console.log("Mathod Slice\n------------\n" + nama2.join(" :'-': ") + "\n\n");

//forEach 
//forEach befungsi untuk mencetak semua element array
//contoh : nama_array.forEach = function(e){
/*               
            cetak output array
            }

*/

// *penting : string + array bisa merubah elemnt array jadi string(tampil)

var angka = [4, 5, 1, 10, 3, 2];

// console.log(angka.join(" "));

// for(var i = 0 ; i < angka.length ; i++){
//     console.log(angka[i]);
// }
console.log("\nVERSI BIASA FOREACH");
var output = "";
angka.forEach( function(e){
    output = output + e + " | ";
});
console.log(output);

function test(array){
    var output = "";
    array.forEach(function(e){
        output = output + e +  " | ";
    });
    
    return output;
}

console.log("\nVERSI FUNCTION FOREACH");
console.log(test(angka));

// ============
//Map
//Map itu digunakan untuk membuat array baru berdasarkan hasil transformasi setiap elemen array lama.
// contoh : nama_array.map = function(e){
/*               
            return e * nilai;
            }
            output

*/

console.log("\nVERSI BIASA MAP");
var hasil = angka.map(function(e) {
    return e * 5;
})

hasil.sort(function(a, b){
    return a - b;
})

hasil.forEach(function(e){
    console.log(e);
});

//filtr
//filtr digunakan untuk mencari elemen dari sebuah array
/*Contoh : nama_array.filtr(function(e){
                return e == value;    
            })*/

var i = [1, 5, 9, 6, 2, 3, "Baihaqie"];

var hasil = i.filter(function(e){
    return e < 6;
});



var hasil2 = i.find(function(e){
    return e < 5;
});

console.log(hasil.join());
console.log(hasil2);