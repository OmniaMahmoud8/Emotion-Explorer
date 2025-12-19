emotionData = {
  happy: {
    explanation:
      "A positive emotional state marked by feelings of joy, contentment, or satisfaction with life or a moment.",
    tips: [
      "Practice gratitude by writing down 3 good things each day.",
      "Spend time with people who support and uplift you.",
      "Do activities you enjoy, even small ones.",
      "Take care of your body (sleep, movement, healthy food).",
    ],
    image: "./assets/happy.png",
  },
  sad: {
    explanation:
      "A natural emotional response to loss, disappointment, or feeling hurt or discouraged.",
    tips: [
      "Allow yourself to feel sad without judging it.",
      "Talk to someone you trust about how you feel.",
      "Express emotions through writing, art, or music.",
      "Do gentle physical activity like walking.",
    ],
    image: "./assets/sad.png",
  },
  angry: {
    explanation:
      "An emotional reaction to frustration, injustice, or feeling threatened or disrespected.",
    tips: [
      "Pause and take deep breaths before reacting.",
      "Step away from the situation temporarily.",
      "Use physical activity to release tension.",
      "Communicate your feelings calmly and clearly.",
    ],
    image: "./assets/angry.png",
  },
  anxious: {
    explanation:
      "A feeling of worry, nervousness, or fear about future events or uncertain situations.",
    tips: [
      "Practice slow breathing or grounding exercises.",
      "Focus on what you can control right now.",
      "Limit overthinking by setting “worry time.",
      "Write down anxious thoughts and challenge them.",
    ],
    image: "./assets/anxious.png",
  },
};

select = document.querySelector("#emotionSelect");
result = document.querySelector("#result");
explanation = document.querySelector("#explanation");
tipsList = document.querySelector("#tips");
image = document.querySelector("#emotionImage");

select.addEventListener("change", function () {
  emotion = this.value;

  if (emotion === "") {
    result.style.display = "none";
    return;
  }

  data = emotionData[emotion];

  explanation.textContent = data.explanation;
  image.src = data.image;

  tipsList.innerHTML = "";

  data.tips.forEach((tip) => {
    li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });

  result.style.display = "block";
});
