// var human;
// var computer;
// var senjata = "";
// var ulang;
// var hasil;

// human = prompt(
//   `\nGAME BATU GUNTING KERTAS\n=====================
// #  No.  #           Senjata             #
// #====#==============#                PILIH SENJATA
// #  1.     #             Batu               #           PANGMUNGKASMU!
// #  2.     #          Gunting            #
// #  3.     #            Kertas             #
// #====#==============#`
// );

// // Senjata Human
// if(human == 1 || human.toLowerCase() == "batu"){
//     senjata = "Batu";
// } else if(human == 2 || human.toLowerCase() == "gunting"){
//     senjata = "Gunting";
// } else if(human == 3 || human.toLowerCase() == "kertas"){
//     senjata = "Kertas";
// } else {
//     senjata = "";
// }

// console.log(`Human ${senjata}`);

// // Asiggment value computer menjadi random

// /*

// Math.random() = "Random Value"
// Math.floor() = "Membulatkan value dari pecahan"

// value Math.random() = 0.237, 1.7675, 2.68767, 3.8757867, 4.78885..... seterusnya

// Math.random() * 3 = 0.6775, 1.786868, 2.8767868 :: 3 value!!
// Math.floor(Math.random() * 3) = 0, 1, 2 :: Menjadi Bulat
// Math.floor(Math.random() * 3) + 1 = 1, 2, 3 :: Angkanya naik dari 0 menjadi 1
// */
// computer = Math.floor(Math.random() * 3) + 1;

// if(computer == 1){
//     computer = "Batu";
// } else if(computer == 2){
//     computer = "Gunting";
// } else {
//     computer = "Kertas";
// }

// // Game
// if(human == "" || human.trim() == ""){
//     alert("Please hoose your weapon.. .....");
// } else {
//     if(senjata == computer || computer == senjata){
//         alert("Kekuatan Kalian Setara!");
//         ulang = confirm("Ayo Coba Lagi!");
//     }

//     else if((senjata === "Batu" && computer === "Gunting") ||
//             (senjata === "Gunting" && computer === "Kertas") ||
//             (senjata === "Kertas" && computer === "Batu" )
//    ) {
//     alert("PLAYER MENANG");
//    }

//    else {
//     alert("Player Kalah");
//    }

// }

// console.log(computer);

let nama = "";
let human;
let computer;
let ulang;
let senjata_human = "";
let senjata_computer = "";
let hasil = "";
let index;

ulang = true;

while (ulang) {
  nama = prompt("Name Player");

  if (nama === "" || nama.trim() === "") {
    alert("Please Enter Your Name.....");
    ulang = false;
  } else {
    human = prompt(
      `\n           GAME BATU GUNTING KERTAS\n            =====================
            #  No.  #           Senjata             #
            #====#==============#                PILIH SENJATA  
            #  1.     #             Batu               #           PANGMUNGKASMU!
            #  2.     #          Gunting            #       
            #  3.     #            Kertas             #
            #====#==============#`
    );

    if (human == "" || human.toLowerCase() == "") {
      alert("Please hoose your weapon.. .");
    } else {

        computer = Math.floor(Math.random() * 3) + 1;

      if (human == 1 || human.toLowerCase() === "batu") {
        senjata_human = "Batu";
      } else if (human == 2 || human.toLowerCase() === "gunting") {
        senjata_human = "Gunting";
      } else if (human == 3 || human.toLowerCase() === "kertas") {
        senjata_human = "Kertas";
      } else {
        senjata_human = "";
      }

      if (computer === 1) {
        senjata_computer = "Batu";
      } else if (computer === 2) {
        senjata_computer = "Gunting";
      } else {
        senjata_computer = "Kertas";
      }

      if(senjata_human === senjata_computer){
        hasil = "Kekuatan Kalian Setara!";
      } else if((senjata_human === "Batu" && senjata_computer === "Gunting") || 
                (senjata_human === "Gunting" && senjata_computer === "Kertas") ||
                (senjata_human === "Kertas" && senjata_computer === "Batu")){
                    hasil = "Human Pemenangnya";
                }
        else {
            hasil = "Computer Pemenangnya";
        }
    }

    index = parseInt(`${ulang}`);

    
    ulang = false;
}
    console.log(`Pertandingan\n==========================`)
    console.log("Human\t\t: " + senjata_human);
    console.log(`Computer\t: ${senjata_computer}\n\n`);
    console.log(`${hasil}`)
    alert(`${hasil}`);

  ulang = confirm("Input Ulang ?");
  console.clear();
}


console.log("Terima Kasih.. .");
