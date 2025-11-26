// My own code

// const generateBtn = document.getElementById("generate-btn");
// const pwOne = document.querySelector(".option1");
// const pwTwo = document.querySelector(".option2");

// const allCharacters = [
//   ..."abcdefghijklmnopqrstuvwxyz",
//   ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ",
//   ..."0123456789",
//   ..."!@#$%^&*()-_=+[]{};:'\"<>,.?/\\|~`",
// ];

// let randomPwOne = "";
// let randomPwTwo = "";

// console.log(allCharacters);

// function generatePwOne() {
//   for (let i = 0; i < 16; i++) {
//     // generate a random Characters
//     const randomNum = Math.floor(Math.random() * allCharacters.length);
//     const randomChar = allCharacters[randomNum];

//     randomPwOne += randomChar;

//     pwOne.textContent = randomPwOne;
//   }
// }

// function generatePwTwo() {
//   for (let i = 0; i < 16; i++) {
//     // generate a random Characters
//     const randomNum = Math.floor(Math.random() * allCharacters.length);
//     const randomChar = allCharacters[randomNum];

//     randomPwTwo += randomChar;

//     pwTwo.textContent = randomPwTwo;
//   }
// }

// function copy() {
//   navigator.clipboard.writeText(pwOne.textContent);
// }
// function copyPwTwo() {
//   navigator.clipboard.writeText(pwTwo.textContent);
// }

// pwOne.addEventListener("click", copy);
// pwTwo.addEventListener("click", copyPwTwo);

// generateBtn.addEventListener("click", () => {
//   generatePwOne();
//   generatePwTwo();
//   randomPwOne = "";
//   randomPwTwo = "";
// });

// AI code for DRY Format

const generateBtn = document.getElementById("generate-btn");
const pwOne = document.querySelector(".option1");
const pwTwo = document.querySelector(".option2");

const allCharacters = [
  ..."abcdefghijklmnopqrstuvwxyz",
  ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  ..."0123456789",
  ..."!@#$%^&*()-_=+[]{};:'\"<>,.?/\\|~`",
];

// 🔥 GENERATE a random password (reusable)
function generatePassword(length = 16) {
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allCharacters.length);
    password += allCharacters[randomIndex];
  }
  return password;
}

// 🔥 RENDER password into any box
function setPassword(element) {
  element.textContent = generatePassword(16);
}

// 🔥 COPY when clicked
function copyPassword(event) {
  navigator.clipboard.writeText(event.target.textContent);
}

// EVENTS
generateBtn.addEventListener("click", () => {
  setPassword(pwOne);
  setPassword(pwTwo);
});

pwOne.addEventListener("click", copyPassword);
pwTwo.addEventListener("click", copyPassword);
