let cars = [
    ["BMW", "Niemiecki samochód"],
    ["Audi", "Auto klasy premium"],
    ["Toyota", "Bardzo niezawodna"],
    ["Ford", "Popularna marka"],
    ["Honda", "Japoński producent"]
];

let quotes = [
    "Samochód to wygoda",
    "Każda podróż to przygoda",
    "Motoryzacja łączy ludzi"
];


let random = Math.floor(Math.random() * quotes.length);
document.getElementById("quote").innerHTML = quotes[random];


function showCars(list) {
    let div = document.getElementById("cars");
    div.innerHTML = "";

    for (let i = 0; i < list.length; i++) {
        div.innerHTML +=
            "<div class='car'><b>" +
            list[i][0] +
            "</b><br>" +
            list[i][1] +
            "</div>";
    }
}

showCars(cars);


function searchCars() {
    let text = document.getElementById("search").value.toLowerCase();

    let filtered = cars.filter(function(car) {
        return car[0].toLowerCase().includes(text);
    });

    showCars(filtered);
}


function login() {
    let name = document.getElementById("login").value;

    if (name == "") {
        document.getElementById("hello").innerHTML = "Wpisz imię!";
    } else {
        document.getElementById("hello").innerHTML = "Witaj Filip " + name;
    }
}


function changeColor() {
    let colors = ["lightgray", "lightblue", "lightgreen", "lightyellow"];
    let r = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[r];
}
