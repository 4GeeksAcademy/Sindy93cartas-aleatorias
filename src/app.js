import "bootstrap";
import "./style.css";


window.onload = function() {
let numbers =[2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K", "A" ];
let icons =["♦", "♥", "♠", "♣"];

let randomNumb = numbers[Math.floor(Math.random() * numbers.length)];
let randomIcons = icons[Math.floor(Math.random() * icons.length)];

let card = document.querySelector("#center")
let domIcon1 = document.querySelector("#trebolSuperior")
let domIcon2 = document.querySelector("#trebolInferior")


if (randomIcons === "♦"|| randomIcons === "♥") {
  domIcon1.style.color = "green";
  domIcon2.style.color = "green";
} else {
  domIcon1.style.color = "purple";
  domIcon2.style.color = "purple";
}


card.innerText = randomNumb;
domIcon1.innerText = randomIcons;
domIcon2.innerText = randomIcons;
};

