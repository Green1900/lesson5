function startQuest() {
    alert("Миссия начинается");
}

let name = prompt("Как тебя зовут, путешественник?");

if (name === "Кот") {
    alert("Ты и есть космический кот!");
} else {
    alert("Привет, " + name + "! Помоги Коту выбраться!");
}

let energy = 10;

while (energy >= 0) {
    console.log("Энергия Кота:" + energy)
    energy--;
}

let energy2 = 5;

if (energy2 === 5) {
    alert("Кот нашел энергетическую печеньку!");
    console.log(energy2 + 3);
}