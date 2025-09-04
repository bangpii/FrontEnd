//Manipulasi DOM
//Manipulation adalah menghapus mengedit atau menambahkan sebuah sesuatu di dalam elemnt

/*Manipulasi DOM : 

  1. Manipulasi Element
   
     - element.innerHTML : Mengganti element <p></p> || <b></b> dll.
     */
const judul = document.getElementById("judul");
judul.innerHTML = "Baihaqie Ar Rafi";
judul.style.backgroundColor = "White";
judul.style.borderRadius = "1rem";

//- element.style.properti
judul.style.fontSize = "4.5rem";
judul.style.fontFamily = "Sans Serif";
//- element.atributList()
// - element.setAttribute() : Menambahkan attribut di dalam sebuah element
const search = document.querySelector(".container section#a p i");
search.setAttribute("data-feather", "search");

//- element.getAttribute() : Untuk Melihat Value dalam attribut
judul.getAttribute("id");

// - element.removeAttribute() : Digunkan untuk menghapus Attribut
search.removeAttribute("data-feather");
search.remove();
//- element.classList
// - element.classList.add() : Menambahkan Class di dalam element
const container = document.querySelector(".container");
container.classList.add("AnjingHOreg", "PepekKuda", "Ankinf");

// - element.classList.remove() : Menghapus Class dalam element
container.classList.remove("AnjingHOreg", "PepekKuda");

// - element.classList.toggle() : jika Class yang di Maksud Ada dia tidak akan membuat tapi kalau gaada toogle akan aktif membuat class baru
document.body.classList.toggle("cth");
container.style.backgroundColor = "White";
container.style.borderRadius = "1rem";

// - element.classList.item() : Digunakan untuk mencari nama class melalui index dimulai dari 0
container.classList.item("1");

// - element.classList.contains() : Digunakan untuk melakukan pengencekan nama class
console.log(container.classList.contains("container"));

// - element.classList.replace() : Digunakan untuk mengganti nama class sebelumnya
container.classList.replace("Ankinf", "barang");

//2. Manipulasi Node

// - document.createElement() : Digunakan untuk membuat Element
const pBaru = document.createElement("p");
const aBaru = document.createElement("a");
// - document.create TextNode() : Digunakan untuk memuat text
const tBaru = document.createTextNode("Paragraf 2");
const tAncer = document.createTextNode("Klik Link ini!");
aBaru.appendChild(tAncer);
// - node.appendchild() : Digunakan untuk menghubungkan element dan text
const parrent = document.querySelector("div.container section#a");
const child = parrent.querySelector("p:nth-of-type(2)");
pBaru.appendChild(tBaru);
// - node.insertBefore() : Digunakan untuk menaruh element baru
parrent.insertBefore(pBaru, child);
pBaru.style.backgroundColor = "lightgreen";
// - parentNode.removeChild() : Digunakan untuk menghapus Element

//Latihan
const pAncer = document.getElementById("a");
const cAncer = pAncer.querySelector("a");
const p3 = pAncer.querySelectorAll("p")[2];
const p4 = pAncer.querySelector("p:nth-of-type(4)");

pAncer.replaceChild(pBaru, cAncer);
pBaru.classList.add("p2");
p3.classList.replace("p2", "p3");
p3.innerHTML = "Paragraf 3";
pAncer.insertBefore(aBaru, p4);
aBaru.setAttribute("href", "http://127.0.0.1:49894/hari1.html");
aBaru.setAttribute("target", "blank");

// - parentNode.replacechild() : Digunakan untuk mngubah Element lama ke yang baru

pAncer.removeChild(p4);
aBaru.style.backgroundColor = "lightgreen";