// // // let username,
// // //     password;

// // // var ulang, ulangpass;

// // // ulang = true;
// // // ulangpass = true;

// // // while(ulang === true) {
// // //     username = prompt("Input Username : ");

// // //     if(username || username.trim() !== ""){

// // //         while(ulangpass == true){
// // //             password = prompt("Input Password : ");

// // //         if(password || password.trim() !== ""){
// // //             alert(username + " Berhasil Login!");
// // //             console.log("Selamat Datang " + username);

// // //             ulang = false;
// // //             ulangpass = false;
// // //         }else{
// // //             alert("Wajib Isi Password!");
// // //             ulangpass = confirm("Input Password Kembali ?");
// // //         }
// // //     }

// // //     }else{
// // //         alert("Wajib Isi Username");
// // //         ulang = confirm("Input Username Kembali ?");
// // //     }

// // // }

// // // console.log("Program Selesai ... ....");

// // // ===================================================
// // // let desk = "Angkot No. ";
// // // let i;
// // // var a = true;
// // // var desk2;

// // // while(a){

// // //     desk2 = prompt("Deks 2 :");
// // //     if(desk2 === ""){

// // //         a = confirm("Mau Input Ulang ?");
// // //     } else {

// // //         i = 1;

// // //         while(i <= 10){
// // //             console.log(desk + i + " " + desk2);

// // //             a = false;
// // //             i++;
// // //         }
// // //         a = confirm("Mau Input Ulang ?");

// // //     }
// // //     console.clear();

// // // }

// // // alert("Program selesai....");
// // // console.log("Terima Kasih....");

// // // =======================================
// // // Latihan 3

// // // let jmlAngkot = 10;
// // // let angkotBeroprasi = 6;
// // // let noAngkot = 1;

// // // while(noAngkot <= angkotBeroprasi){
// // //     console.log("Angkot " + noAngkot + ". Beroprasi Dengan Baik");

// // //     noAngkot++;
// // // }

// // // for(angkotBeroprasi ; angkotBeroprasi < jmlAngkot ; angkotBeroprasi++){
// // //     console.log("Angkot " + (angkotBeroprasi + 1) + ". Beroprasi Dengan Buruk");
// // // }

// // // ========================
// // // Latihan 4

// // // var angkotBeroprasi = 6;
// // // var tidakberoprasi = 4;
// // // var jmlAngkot = 10;
// // // let ulang;
// // // var pil;
// // // let angkot;
// // // var pilihan;

// // // ulang = true;

// // //     while(ulang === true){
// // //         for(var noAngkot = 1 ; noAngkot <= angkotBeroprasi ; noAngkot++){
// // //             console.log("Angkot " + noAngkot + ". Beroprasi dengan baik");
// // //         }

// // //         for(var noAngkot = 1 ; noAngkot <= tidakberoprasi ; noAngkot++){
// // //             console.log("Angkot " + (noAngkot + 6) + ". Sedang Tidak Beroprasi");
// // //         }
// // //         pil = prompt("PILIH ANGKOT : ");
// // //         pilihan = parseInt(pil);

// // //         if(pilihan == 1 || pilihan == 2 || pilihan == 3 || pilihan == 4 || pilihan == 5 || pilihan == 6){
// // //             angkot = "Angkot " + pilihan + ". Beroprasi dengan baik";
// // //         }else if(pilihan == 7 || pilihan == 8 || pilihan == 9 || pilihan == 10){
// // //             angkot = "Angkot " + pilihan + ". Tidak Sedang Beroprasi";
// // //         }else{
// // //             angkot = "Inputan Eror. ....";
// // //         }

// // //         ulang = false;
// // //         console.clear();
// // //         console.log(angkot);
// // //         ulang = confirm("Input Ulang ?");
// // //         console.clear();

// // //     }

// // //     console.clear();
// // //     console.log("Program Selesai");

// // // ============================================
// // // Latihan 5

// // // let AngkotBeroprasi;
// // // let Angkottidakberoprasi;
// // // let ulang;
// // // let nama;
// // // let nik;

// // // AngkotBeroprasi = 6;
// // // Angkottidakberoprasi = 4;
// // // ulang = true;

// // // while(ulang){
// // //     nama = prompt("Input Nama Anda");
// // //     nik = prompt("Input Nik Anda");

// // //     console.log("==============================");
// // //     console.log("Nama Anda\t: "+ nama);
// // //     console.log("NIK Anda\t: "+ nik);
// // //     console.log("==============================\n\n");
// // //     for(var i = 1 ; i <= AngkotBeroprasi ; i++){
// // //         if(i === 2 || i === 4 || i === 5){

// // //             console.log("Angkot No." + i + " Sedang Lembur");

// // //         } else {
// // //             console.log("Angkot No." + i + " Beroprasi Dengan Baik");
// // //         }
// // //     }

// // //     for(var i = 1 ; i <= Angkottidakberoprasi ; i++){
// // //         console.log("Angkot No."+(i + 6)+ " Sedang Tidak Beroprasi");
// // //     }
// // //     ulang = confirm("Ulang Program ?");
// // // }

// // // ============================================
// // // Latihan 6

// // let nama;
// // let noBus;
// // let jumlhBus;
// // var ulang;

// // ulang = true;

// // while(ulang) {

// // nama = prompt(
// //   "SELAMAT DATANG DI BUS PARIWISATA MEDAN\n================================\n\nPlease Enter Your Name. ...."
// // );

// // if (nama == "" || nama.trim() == "" ) {
// //   alert("Please Enter Your Name. ....");
// //   ulang = false;
// //   ulang = confirm("Mau Input Kembali ?");
// // } else {
// //   let pil;
// //   let harga;
// //   let nama_bus;
// //   let tujuan;
// //   let tanggal;
// //   let jamNow;
// //   let jam;
// //   let menit;
// //   let ket;
// //   let card_jam;

// //   jamNow = new Date();

// //   jamPMAM = jamNow.toLocaleTimeString("id-ID", {
// //     hour: "2-digit",
// //     minute: "2-digit",
// //     second: "2-digit",
// //     hour12: true
// //   });

// //   jam = jamNow.getHours();
// //   menit = jamNow.getMinutes();
// //   ket = "";

// //   if(jam >= 1 && jam < 12){
// //     ket = "Pagi";

// //   } else if(jam === 12 || (jam > 12 && jam < 15)){
// //     ket = "Siang";

// //   } else if(jam >= 15 && ( jam < 18 || ( jam === 18 && menit <= 30))){
// //     ket = "Sore";
// //   } else {
// //     ket = "Malam";
// //   }

// //   pil = prompt(
// //     "================================\nBUS PARIWISATA MEDAN SEKITAR\n================================\nWelcome To My Buss " +
// //       nama +
// //       "\n\n1. Buss (Medan - Aceh)\n2. Buss (Medan - Mandailing)\n3. Buss (Medan - Sibolga)\n4. Buss (Medan - Sidikalang)\n5. Buss (Medan - Binjai)\n================================\nPILIH (1 | 2 | 3 | 4 | 5)"
// //   );

// //   switch (true) {
// //     case pil == 1:
// //     case pil == "1":
// //     case pil.toLowerCase == "buss (medan - aceh)":
// //     case pil.toLowerCase() == "medan - aceh":
// //     case pil.toLowerCase() == "(medan - aceh)":
// //     case pil.toLowerCase() == "1. buss (medan - aceh)":

// //       harga = 500000;
// //       nama_bus = "Bus (Medan - Aceh)";
// //       tujuan = "Aceh";
// //       tanggal = new Date().toLocaleDateString("id-ID", {
// //         weekday : "long",
// //         year : "numeric",
// //         month : "long",
// //         day : "numeric"
// //       });

// //       card_jam = `${jamPMAM} - ${ket}`;

// //       break;

// //     case pil == 2:
// //     case pil == "2":
// //     case pil.toLowerCase() == "buss (medan - mandailing)":
// //     case pil.toLowerCase() == "medan - mandailing":
// //     case pil.toLowerCase() == "(medan - mandailing)":
// //     case pil.toLowerCase() == "1. buss (medan - mandailing)":

// //       harga = 200000;
// //       nama_bus = "Bus (Medan - Mandailing)";
// //       tujuan = "Mandailing";
// //       tanggal = new Date().toLocaleDateString("id-ID", {
// //         weekday : "long",
// //         year : "numeric",
// //         month : "long",
// //         day : "numeric"
// //       });

// //       card_jam = `${jamPMAM} - ${ket}`;

// //       break;

// //     case pil == 3:
// //     case pil == "3":
// //     case pil.toLowerCase() == "buss (medan - sibolga)":
// //     case pil.toLowerCase() == "medan - sibolga":
// //     case pil.toLowerCase() == "(medan - sibolga)":
// //     case pil.toLowerCase() == "1. buss (medan - sibolga)":

// //       harga = 300000;
// //       nama_bus = "Bus (Medan - Sibolga)";
// //       tujuan = "Sibolga";
// //       tanggal = new Date().toLocaleDateString("id-ID", {
// //         weekday : "long",
// //         year : "numeric",
// //         month : "long",
// //         day : "numeric"
// //       });

// //       card_jam = `${jamPMAM} - ${ket}`;
// //       break;

// //     case pil == 4:
// //     case pil == "4":
// //     case pil.toLowerCase() == "buss (medan - sidikalang)":
// //     case pil.toLowerCase() == "medan - sidikalang":
// //     case pil.toLowerCase() == "(medan - sidikalang)":
// //     case pil.toLowerCase() == "1. buss (medan - sidikalang)":

// //       harga = 300000;
// //       nama_bus = "Bus (Medan - Sidikalang)";
// //       tujuan = "Sidikalang";
// //       tanggal = new Date().toLocaleDateString("id-ID", {
// //         weekday : "long",
// //         year : "numeric",
// //         month : "long",
// //         day : "numeric"
// //       })

// //       card_jam = `${jamPMAM} - ${ket}`;

// //       break;

// //     case pil == 5:
// //     case pil == "5":
// //     case pil.toLowerCase() == "buss (medan - binjai)":
// //     case pil.toLowerCase() == "medan - binjai":
// //     case pil.toLowerCase() == "(medan - binjai)":
// //     case pil.toLowerCase() == "1. buss (medan - binjai)":

// //       harga = 10000;
// //       nama_bus = "Bus (Medan - Binjai)";
// //       tujuan = "Binjai";
// //       tanggal = new Date().toLocaleDateString("id-ID", {
// //         weekday : "long",
// //         year : "numeric",
// //         month : "long",
// //         day : "numeric"
// //       })

// //       card_jam = `${jamPMAM} - ${ket}`;
// //       break;

// //     default:
// //       alert("Please Select Buss from the menu. ...");
// //   }
// //   console.log(nama + "\n" + nama_bus + "\n" + tujuan + "\n" + harga + "\n" + tanggal + "\n" + card_jam);
// //   alert(
// //     "=============================================\n                            CARD PESANAN BUSS PARIWISATA\n=============================================\n       Nama Lengkap         #       " +
// //       nama +
// //       "\n       Jenis Bus                   #       " +
// //       `${nama_bus}\n       Lokasi Tujuan            #       ${tujuan}\n       Tanggal Berangkat    #       ${tanggal}\n       Waktu Berangkat      #       ${card_jam}\n       Total Harga               #       ${harga}`
// //   );

// //   ulang = false;
// //   ulang = confirm("Mau Input Kembali ?");
// // }

// // }
// // console.clear();
// // console.log("Program Success. ....");

// // =========================================
// // SOAL LATIHAN 7

// let bintang = "";
// var jml_index = prompt("Jumlah Bintang");

// var index = parseInt(jml_index);

// for (var i = 0; i < index ; i++) {
//   for (var j = 0; j <= i; j++) {
//     bintang = `${bintang} * `;
//   }
//   bintang = `${bintang}\n`;
// }

// console.log(bintang);

// // let bintang = "";

// // for(var i = 0 ; i < 5 ; i++){
// //   bintang = `${bintang} * baris - ${i}\n`;

// //   for(var j = 0 ; j < 5 ; j++){
// //     bintang = `${bintang} * baris ${i} kolom - ${j}\n`;
// //   }
// //   bintang = `${bintang}\n`;
// // }

// // console.log(bintang)

// var date;

// date = new Date().toLocaleDateString("id-ID", {
//   weekday : "long",
//   year : "numeric",
//   month : "long",
//   day : "numeric"
// });

// var jam;

// jam = new Date().toLocaleTimeString("id-ID", {
//   hour : "2-digit",
//   minute : "2-digit",
//   second : "2-digit",
//   hour12 : true
// })

// console.log(`\n\nTanggal\t: ${date}\nJam\t\t: ${jam}`);

// =====================================
// LATIHAN 8

// function volumKubus() {
//   var s1 = 8,
//     s2 = 3,
//     hasil = 0;

//   s1 = 8 * 8 * 8;
//   s2 = 3 * 3 * 3;

//   hasil = s1 + s2;

//   return hasil;
// }

// console.log(volumKubus());

// var sisi1 = 8;
// var sisi2 = 3;

// sisi1 = 8 * 8 * 8;
// sisi2 = 3 * 3 * 3;

// function volumeKubus(s3, s4) {
//   var hasil2;

//   hasil2 = s3 + s4;

//   return hasil2;
// }

// console.log(volumeKubus(sisi1, sisi2));

// function persegiPanjang(p, l) {
//   var panjang;
//   var lebar;
//   var luas = 0;

//   panjang = p;
//   lebar = l;

//   luas = panjang * lebar;
//   return luas;
// }

// console.log(persegiPanjang(50, 3));

// ===========================

var human;
var menuPilihan;
var ulang;

ulang = true;

while (ulang) {
  human = namaPlayer();

  if (human === "" || human.trim() == "") {
    alert("Please Enter Your Name.. ....");
    ulang = confirm("Klik Ya untuk Lanjut!");
  } else {
    ulang = false;
    var playerSenjata = menuSenjata();
    var enemySenjata = enemy();

    console.log(
      `=============================\n\t HASIL PERTANDINGAN\n=============================\n\nPlayer\t\t: ${senjataPlayer(
        playerSenjata
      )}\nComputer\t: ${senjataEnemy(
        enemySenjata
      )}\n\n=============================\n\t  Player ${hasilPertandingan(
        playerSenjata,
        enemySenjata
      )}\n=============================`
    );

    alert(`${human} ${hasilPertandingan(playerSenjata, enemySenjata)}`);
  }

  // class Nama
  function namaPlayer() {
    var nama;

    nama = prompt("Name Player!");
    return nama;
  }

  // Class Random
  function enemy() {
    var senjata;

    senjata = Math.floor(Math.random() * 3) + 1;

    return senjata;
  }

  // senjata Player
  function senjataPlayer(pil) {
    pil.toString().toLowerCase();

    if (pil == 1 || pil == "batu") {
      return "Batu";
    } else if (pil == 2 || pil == "gunting") {
      return "Gunting";
    } else if (pil == 3 || pil == "kertas") {
      return "Kertas";
    } else {
      return "Pilih Senjata Mu!";
    }
  }

  //senjata Musuh
  function senjataEnemy(pil) {
    pil.toString().toLowerCase();

    if (pil == 1 || pil == "batu") {
      return "Batu";
    } else if (pil == 2 || pil == "gunting") {
      return "Gunting";
    } else if (pil == 3 || pil == "kertas") {
      return "Kertas";
    } else {
      return "Eror...";
    }
  }

  //hasil
  function hasilPertandingan(player, enemy) {
    player.toString();
    enemy.toString();

    if (player == enemy) {
      return "Setara!";
    } else if (
      (player == 1 && enemy == 2) ||
      (player == 2 && enemy == 3) ||
      (player == 3 && enemy == 1)
    ) {
      return "Menang!";
    } else {
      return "Kalah!";
    }
  }

  function menuSenjata() {
    var pilihSenjata;

    pilihSenjata =
      prompt(`\n           GAME BATU GUNTING KERTAS\n            =====================
            #  No.  #           Senjata             #
            #====#==============#                PILIH SENJATA  
            #  1.     #             Batu               #           PANGMUNGKASMU!
            #  2.     #          Gunting            #       
            #  3.     #            Kertas             #
            #====#==============#`);

    return pilihSenjata;
  }

  ulang = confirm("Klik Ya untuk Lanjut!");
  console.clear();
}

alert("Terima Kasih:)");
