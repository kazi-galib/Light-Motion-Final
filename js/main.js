
// The welcome message is intentionally loaded on the index page only.
window.addEventListener("load", function () {
  window.alert("Welcome to Light, Motion & Memory — a personal photo collection by Kazi Galib Shahriar. Enjoy exploring!");
});

// A small user-input feature written for this project.
function suggestPhoto() {
  const mood = document.getElementById("moodChoice").value;
  const result = document.getElementById("reflectionResult");
  const suggestions = {
    wonder: "Visit “The glow of wonder” — the blue illuminated forms invite you to imagine another world. Open the Gallery to see it.",
    energy: "Visit “Colour in motion” — the neon ride captures speed, colour and a feeling of freedom.",
    calm: "Visit “A quiet ending” — the golden-hour sky is a reminder to slow down and notice a passing moment.",
    change: "Visit “The sky keeps changing” — dramatic clouds show how quickly a familiar view can transform."
  };
  if (!mood) {
    result.textContent = "Please choose a feeling first, then try again.";
    return;
  }
  result.textContent = suggestions[mood];
}
