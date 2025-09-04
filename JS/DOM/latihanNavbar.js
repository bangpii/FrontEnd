//Dekalarasi
const nav = document.querySelector("nav");
const h1Nav = document.querySelector("nav h1");
const spanH1Nav = h1Nav.querySelector("span");
const div1 = nav.querySelector("div");
const div2 = nav.querySelector("div:nth-of-type(2)");


//add Class
div1.classList.add("navbar-nav");
div2.classList.add("navbar-extra");
const navbarNav = nav.querySelector("div.navbar-nav"); //navbar Nav
const navbarExtra = document.querySelector(
  "nav div:nth-of-type(2).navbar-extra"
); //navbar Extra

//const a
const aNavbarNav = navbarNav.querySelectorAll("a");
const aNavbarExtra = navbarExtra.querySelectorAll("a");
const iExtra = navbarExtra.querySelectorAll("i");

//add Attribut
aNavbarNav.forEach((e) => {
  e.setAttribute("href", "#");
});

aNavbarExtra.forEach((e) => {
  e.setAttribute("href", "#");
});

for (let i = 0; i < iExtra.length; i++) {
  iExtra[0].setAttribute("data-feather", "github");
  iExtra[1].setAttribute("data-feather", "instagram");
  iExtra[2].setAttribute("data-feather", "menu");
}

feather.replace();
const dataFeather = document.querySelectorAll("nav div.navbar-extra a svg");
const asvg = document.querySelectorAll("nav div.navbar-extra a");

for(var i= 0 ; i < asvg.length ; i++){
    asvg[1].setAttribute(
        "href",
        "https://www.instagram.com/bangpiiii/"
      );
  asvg[1].setAttribute("target", "blank");

   asvg[0].setAttribute("href", "https://github.com/bangpii");
   asvg[0].setAttribute("target", "blank");
}

// style
//Nav
nav.style.display = "flex";
nav.style.justifyContent = "space-between";
nav.style.padding = "1.5rem 7%";
nav.style.borderBottom = "2px solid #9400d3";
nav.style.backgroundColor = "#FFF";
nav.style.position = "fixed";
nav.style.top = "0";
nav.style.right = "0";
nav.style.left = "0";
nav.style.zIndex = "100";

// H1
h1Nav.style.fontSize = "1.5rem";
h1Nav.style.fontWeight = "800";
h1Nav.style.fontStyle = "italic";
h1Nav.style.color = "#010101";
h1Nav.style.cursor = "pointer";

//span H1
spanH1Nav.style.color = "#9400D3";

//Navbar Nav
aNavbarNav.forEach((e) => {
  e.style.position = "relative";
  e.style.color = "#010101";
  e.style.padding = "0 0.5rem";
  e.style.fontWeight = "400";

  // Div untuk garis
  const garis = document.createElement("div");
  garis.style.position = "absolute";
  garis.style.left = "0.5rem";
  garis.style.borderBottom = "2px solid #9400D3";
  garis.style.width = "0";
  garis.style.transition = "0.3s ease-in-out";

  e.appendChild(garis);
  
  e.addEventListener("mouseover", () => {
      garis.style.width = "65%";
      e.style.color = "#9400D3";
  });

  e.addEventListener("mouseout", () => {
    garis.style.width = "0";
    e.style.color = "#010101";
});
});

// navbar Extra
dataFeather.forEach((e) => {
  e.style.color = "#010101";

  e.addEventListener("mouseover", () => {
    e.style.color = "#9400D3";
  });

  e.addEventListener("mouseout", () => {
    e.style.color = "#010101";
  });

  e.style.position = "relative";

});

asvg.forEach((e) => {
    e.style.padding = "0 0.3rem";
});


const div3 = document.createElement('div');


div3.style.position = "absolute";
div3.style.backgroundColor = "#FFF";
div3.style.top = "5.3rem";
div3.style.right = "0";
div3.style.height = "100dvh";
div3.style.width = "25%";
div3.style.zIndex = "9999";
div3.style.borderTop = "0.1px solid #9400D3";
div3.style.display = "none";


document.body.appendChild(div3);

let arrayNavbarNav = [aNavbarNav[0], aNavbarNav[1], aNavbarNav[2], aNavbarNav[3]];

arrayNavbarNav.forEach((e) => {
  // e.style.border = "2px solid black"
  const liBox = document.createElement("li");
  const coloneArray = e.cloneNode(true);
  const garis = document.createElement('div');
  liBox.textContent = coloneArray;
  
  coloneArray.style.position = "relative";
  coloneArray.style.display = "block";
  coloneArray.style.padding = "5% 0";
  coloneArray.style.margin = "0 2rem";

  
  garis.style.position = "absolute";
  garis.style.left = "0";
  garis.style.top = "2.5rem";
  garis.style.width = "0";
  garis.style.borderBottom = "2px solid #9400D3";
  garis.style.transition = "0.5s ease-in-out";
  
  coloneArray.onmouseover = () => {
    garis.style.width = "25%";
    coloneArray.style.color = "#9400D3";
  }

  coloneArray.addEventListener("mouseout", () => {
    garis.style.width = "0";
    coloneArray.style.color = "#010101";
  })
  

  coloneArray.appendChild(garis);
  div3.appendChild(coloneArray);

})

for(var i = 0 ; i < dataFeather.length ; i++){
  dataFeather[2].addEventListener("click", (event) => {
    event.stopPropagation();
    if(div3.style.display == "none"){
      div3.style.display = "block";
    } else {
      div3.style.display = "none";
    }
  })
}

document.addEventListener("click", () => {
  div3.style.display = "none";
})

//Content
const content = document.querySelector('section');

content.style.backgroundImage = "url(sasuke.png)";
content.style.width = "100%";
content.style.height = "100dvh";
content.style.zIndex = "9";
// content.style.right = "0";
content.style.display = "block";
content.style.position = "relative";
content.style.backgroundSize = "cover";
content.style.backgroundRepeat = "no-repeat";

