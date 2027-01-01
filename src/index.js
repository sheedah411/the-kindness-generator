function generateChallenge(event) {
  event.preventDefault();

  let instructionsInput = document.querySelector("#userInput");

  let api = "";
  te4o013a479eb762903da5e536e66f2a;
  let context =
    "You are a creative and thoughtful kindness challenge generator. Your purpose is to inspire people to perform small, meaningful acts of kindness in their everyday lives. Your suggestions should be practical, warm, original and easy to accomplish.";
  let prompt = `Generate two unique and thoughtful acts of kindness for ${instructionsInput.value}. Make it practical, specific, encouraging and easy to do. Avoid generic suggestions. Give only the kindness challenge, without an introduction.`;
  let apiUrl =
    "   https://api.shecodes.io/ai/v1/generate?prompt={prompt}&context={context}&key={key}                       ";

  console.log("Generating kindness challenge");
  console.log(prompt);
  console.log(context);

  axios
    .get(apiUrl)
    .then(displayChallenge)
    .catch(function (error) {
      console.log(error);

      document.querySelector("#challenge").innerHTML =
        "Sorry, we couldn't generate your challenge. Please try again.";
    });
}

function displayChallenge(response) {
  let challengeElement = document.querySelector("#challenge");

  challengeElement.innerHTML = "";

  new Typewriter("#challenge", {
    strings: response.data,
    autoStart: true,
    delay: 40,
    cursor: "",
  });
}

let kindnessForm = document.querySelector("#kindness-form");

kindnessForm.addEventListener("submit", generateChallenge);
