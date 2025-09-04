// //Event 
// //Event adalah suatu aksi yang terjadi di element dalam dokumen DOM

// const aHendler = document.querySelector('div.container section#a a');
// const aParent = document.querySelector('div.container section#a')
// const p4 = document.querySelector('div.container section#b p');
// const ul = document.querySelector('div.container section#b ul');

// let index = 4;
// function tambahLi(){

//     const eElement = document.createElement("li");
//     const tElement = document.createTextNode(`Item ${index}`);
//     eElement.appendChild(tElement);
//     ul.appendChild(eElement);
//     index++;
// };


// //1. Event Hendler
// aHendler.onclick = function(){
//     aHendler.style.backgroundColor = "Black";
//     aHendler.style.color = "White";
//     aHendler.style.textDecoration = "None";
//     aHendler.setAttribute("target", "blank");

//     const element = document.createElement('a');
//     const text = document.createTextNode("Klik Disini!");
//     element.appendChild(text);
//     aHendler.appendChild(element);

// };

// //2. Event Listiner
// p4.addEventListener('click', function(){
//     tambahLi();
// });




// 1. Event handler
const p1 = document.querySelector('div.container section#a p');
p1.innerHTML = "Coffie Shop";
const tagI = document.createElement('i');

tagI.setAttribute("id", "tagI");
tagI.setAttribute("data-feather", "menu");
p1.style.fontFamily = 'sans Serif';
p1.style.fontWeight = "700";
p1.style.fontSize = "1.5rem";

p1.appendChild(tagI);
const i = p1.querySelector('i#tagI');

p1.style.paddingTop = "2.7rem";
p1.style.fontFamily = "sans Serif";
tagI.style.borderRadius = "50%";
tagI.style.width = "4%";
tagI.style.height = "4%";
tagI.style.marginLeft = "22rem";
tagI.style.marginTop = "-2rem";

feather.replace();

const jSvg = p1.querySelector('svg');
jSvg.style.cursor = "pointer";


let menuNav = ["Home", "About Me", "contact"];

const div = document.createElement('div');

div.style.backgroundColor = "White";
div.style.height = "15dvh";
div.style.width = "15%";
div.style.position = "absolute";
div.style.top = "20.1rem";
div.style.right = "18.9rem";
div.style.border = "1px solid #010101";
div.style.zIndex = "111";
div.style.display = "none";

document.body.appendChild(div);

menuNav.forEach(e =>{
    let li = document.createElement('li');
    li.textContent = e;
    
    li.style.padding = "0";
    li.style.margin = "1rem";
    li.style.textDecoration = "none";
    li.style.border = "none";
    li.style.listStyleType = "none";
    li.style.fontFamily = "sans Serif";
    li.style.fontSize = "1.2rem";
    li.style.marginLeft = "0.1rem";
    li.style.cursor = "pointer";
    // li.style.transition = "border-bottom 5s linear, padding 5s linear";

    li.onmouseover = () => {
        li.style.borderBottom =  "0.1rem solid #010101";
    }
   

    li.onmouseout = () => {

        li.style.borderBottom = "none";
 
    }

    div.appendChild(li);
});
// 2. Event Listiner
jSvg.addEventListener("click", () => {
    if(div.style.display == "none"){
        div.style.display = "block";
    } else {
        div.style.display = "none";
    }
})
