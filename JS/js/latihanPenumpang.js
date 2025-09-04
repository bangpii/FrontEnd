// var penumpang = [];

// function tambahPenumpang(nama, array){
//     var kursi = false;

//     if(array.length == 0){
//         array.push(nama);
//         return array;
//     }

//     array.forEach(function(e, i){
//         if(e == undefined && !false){
//             array[i] = nama;
//             kursi = true;
//         } else if(e == nama){
//             console.log(nama + " Sudah di Dalam Angkot");
//             kursi = true;
//         }
//     });

//     if(!kursi){
//         array.push(nama);
//         return array;
//     }

//     return array;
// }

// function hapusPenumpang(nama, array){
//     var cekkursi = false; //ada orang

//     if(array.length == 0){
//         console.log("Angkot Masi Kosong");
//         return array;
//     }

//     array.forEach(function(e, i){
//         if(array[i] == nama){
//             array[i] = undefined;
//             cekkursi = true;
//         } 
//     });

//     if(!cekkursi){
//         console.log("Nama "+nama+" tidak ada di Penumpang");
//     }
//     return array;
// }
//Rules 
/*- Jika Angkot Kosong, penumpang duduk di kursi pertama
  - penumpang berikutnya duduk di kursi selanjutnya secara berurutan
  - JIka ada kursi kosong(karena penumpang turun), penumpang yang naik berikutnya duduk di kursi kosong terlebih dahulu
  - Asumsi kursi tidak akan penuh dan akan bertambah tetrus jika ada penumpang naik
  - Nama penumpang tidak boleh sama*/






var angkotMedan;

angkotMedan = {

    angkot: [],

    tambahPenumpang: function(){

        let nama = prompt("Input Nama Anda");
        let kursi = false;

        if(nama != "" || nama.trim() != ""){
            this.angkot.push(nama);
        } else {
            console.log("Nama tidak Boleh kosong");
        }

        this.angkot.forEach(function(n, i){
           if(n == undefined && !kursi){
            this.angkot[i] = nama;
            kursi = true;
           } else if(n == nama){
            console.log(nama + "Berada di dalam Angkot");
            kursi = true;
           }
        });

        if(this.angkot.length == 0){
            this.angkot.push(nama);
            return this.angkot;
        }

        return this.angkot;
    }

}

console.log(angkotMedan.tambahPenumpang());