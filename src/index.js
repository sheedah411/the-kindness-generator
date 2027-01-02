let loadinInterval;

function generateChallenge(event) {
  event.preventDefault();

  let instructionsInput = document.querySelector("#userInput");
  let challengeElement = document.querySelector("#challenge");
  let submitButton = document.querySelector(".submit-button");
  if (instructionsInput.value.trim() === "") {
    challengeElement.innerHTML = "Please tell us who you'd like to be kind to.";
    return;
  }

  let loadingDots = 0;
  challengeElement.innerHTML = "Creating your kindness challenge";

  clearInterval(loadinInterval);
  loadinInterval = setInterval(function () {
    loadingDots = (loadingDots + 1) % 4;
    challengeElement.innerHTML =
      "Creating your kindness challenge" + ".".repeat(loadingDots);
  }, 500);

  submitButton.disabled = true;
  submitButton.value = "Creating your challenge...";

  let apiKey = "te4o013a479eb762903da5e536e66f2a";
  let context =
    "You are a creative and thoughtful kindness challenge generator. You create practical, meaningful and original acts of kindness that people can easily perform in everyday life.";
  let prompt = `Generate one unique and thoughtful act of kindness for ${instructionsInput.value}. Make it specific, practical, encouraging and easy to accomplish. Give only the challenge.`;
  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${encodeURIComponent(prompt)}&context=${encodeURIComponent(context)}&key=${encodeURIComponent(apiKey)}`;

  console.log("Generating kindness challenge...");

  axios
    .get(apiUrl)
    .then(displayChallenge)
    .catch(function (error) {
      console.log(error);
      challengeElement.innerHTML =
        "Sorry, there was an error generating your challenge. Please try again.";
      submitButton.disabled = false;
      submitButton.value = "Give me a challenge";
    });
}

function displayChallenge(response) {
  clearInterval(loadinInterval);

  let challengeElement = document.querySelector("#challenge");
  challengeElement.innerHTML = "";

  new Typewriter("#challenge", {
    strings: response.data.answer,
    autoStart: true,
    delay: 40,
    cursor: "",
  });

  let submitButton = document.querySelector(".submit-button");

  submitButton.disabled = false;
  submitButton.value = "Give me a challenge";
}

let kindnessForm = document.querySelector("#kindness-form");

kindnessForm.addEventListener("submit", generateChallenge);
