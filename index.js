let nicknames = [
    "Boss",
    "Rockstar",
    "Natural",
    "Legend",
    "Champion",
    "King",
    "Queen",
    "Champion",
    "Hero",
    "Mastermind",
    "Beauty",
    "Superstar",
    "com and composed",
    "Tiger"
   
];

// Access elements
let btn = document.getElementById("btn");
let nameInput = document.getElementById("name");
let result = document.getElementById("result");
let body=document.body;


body.style.height = "100vh";
body.style.display = "flex";
body.style.justifyContent = "center";
body.style.alignItems = "center";
body.style.background = "linear-gradient(135deg, #1d2671, #c33764)";
body.style.fontFamily = "Arial, Helvetica, sans-serif";


let container = document.createElement("div");
container.style.backgroundColor = "white";
container.style.padding = "30px 40px";
container.style.borderRadius = "12px";
container.style.textAlign = "center";
container.style.width = "350px";
container.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";

// Move all elements inside container
container.appendChild(document.querySelector("h2"));
container.appendChild(nameInput);
container.appendChild(document.createElement("br"));
container.appendChild(document.createElement("br"));
container.appendChild(btn);
container.appendChild(result);

body.appendChild(container);

// Input styling
nameInput.style.width = "100%";
nameInput.style.padding = "10px";
nameInput.style.borderRadius = "6px";
nameInput.style.border = "1px solid #ccc";
nameInput.style.fontSize = "16px";

// Button styling
btn.style.marginTop = "10px";
btn.style.padding = "10px 20px";
btn.style.border = "none";
btn.style.borderRadius = "6px";
btn.style.backgroundColor = "#1d2671";
btn.style.color = "white";
btn.style.fontSize = "16px";
btn.style.cursor = "pointer";

// Button hover effect
btn.addEventListener("mouseenter", () => {
    btn.style.backgroundColor = "#c33764";
});

btn.addEventListener("mouseleave", () => {
    btn.style.backgroundColor = "#1d2671";
});

// Result text styling
result.style.marginTop = "20px";
result.style.fontSize = "18px";
result.style.fontWeight = "bold";
result.style.color = "#1d2671";

// Button click event
btn.addEventListener("click", () => {

    let userName = nameInput.value;

    if (userName === "") {
        result.textContent = "Please enter your name first ❗";
        return;
    }

    // Random nickname logic
    let randomIndex = Math.floor(Math.random() * nicknames.length);
    let randomNick = nicknames[randomIndex];

    // Display output
    result.textContent = `${userName}, your nickname is "${randomNick}" `;
});