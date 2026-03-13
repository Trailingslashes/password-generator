const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

const copyButtons = document.querySelectorAll(".copy-btn");
const textToCopy = document.getElementById("password-one").textContent;
const confirmationMessage = document.getElementById("confirmationMessage");

function generatePassword() {
  let password = "";
  for (let i = 0; i < 15; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }
  return password;
}

function generatePasswords() {
  document.getElementById("password-one").textContent = generatePassword();
  document.getElementById("password-two").textContent = generatePassword();
}

copyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const block = button.parentElement;
    const password = block.querySelector("p").textContent;
    const confirmationMessage = block.getElementsByClassName(
      "confirmationMessage",
    );

    navigator.clipboard.writeText(password).then(() => {
      confirmationMessage.innerText = "Copied!";
      setTimeout(() => {
        confirmationMessage.innerText = "";
      }, 2000);
    });
  });
});
