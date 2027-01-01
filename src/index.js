function generateChallenge(event) {
  event.preventDefault();

  let userInput = document.querySelector("#userInput");
  let challenge = document.querySelector("#challenge");

  let person = userInput.value;

  let challenges = [
    `Give a sincere compliment to ${person}.`,
    `Check on ${person} and ask how their day is going.`,
    `Do something thoughtful to make ${person} smile.`,
    `Send ${person} a kind and encouraging message.`,
    `Offer to help ${person} with something today.`,
  ];

  let randomChallenge = Math.floor(Math.random() * challenges.length);

  // TYPEWRITER EFFECT STARTS HERE
  challenge.innerHTML = "";

  new Typewriter("#challenge", {
    strings: challenges[randomChallenge],
    autoStart: true,
    delay: 40,
    cursor: "",
  });
}

// Find the kindness form
let kindnessForm = document.querySelector("#kindness-form");

// Listen for form submission
kindnessForm.addEventListener("submit", generateChallenge);
