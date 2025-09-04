//DOM (Document Object Model)
//document
console.log(document);

//DOM SELECTION
/*Mathod Selection
  1. getElementById()
  2. getElementsNameTag()
  3. getElementsNameClass()
  4. querySelection()
  5. querySelectionAll()*/

const judul = document.getElementById("judul");
judul.style.color = "white";
judul.style.backgroundColor = "black";
judul.innerHTML = "Teks Deskripsi";
judul.style.borderRadius = "4%";
// judul.style.textAlign = "center";

// - geteleemntByNameClass()
const container_a = document.getElementsByClassName("container")[0];
container_a.style.backgroundColor = "Black";


// - getEklementsTagName()
const paragraf = document.getElementsByTagName('p');
for(var i = 0 ; i < paragraf.length ; i++){
    paragraf[i].style.color = "White";
    paragraf[i].style.backgroundColor = "Black";
}

const section_a = document.querySelector(".container #a");
section_a.style.backgroundColor = "black";



// - querySelector()
const ancer = document.querySelector(".container #a a");
ancer.style.color = "#339DCC";
ancer.innerHTML = "Follow My Media Social 😄"
ancer.style.textDecoration = "none";
ancer.style.backgroundColor = "Black";

// - QueryselectorAll()
const li = document.querySelectorAll(".container #b ul li");
li.forEach((e) => {
    e.style.backgroundColor = "Black";
    e.style.color = "White";
})

const section_b = document.querySelector(".container #b");
section_b.style.backgroundColor = "Black";