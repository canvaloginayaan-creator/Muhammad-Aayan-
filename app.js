async function askAI() {

  const question =
    document.getElementById("question").value;

  const answerBox =
    document.getElementById("answer");

  answerBox.innerHTML = "Thinking...";

  try {

    const answer =
      await getAIAnswer(question);

    answerBox.innerHTML = answer;

  } catch(error) {

    answerBox.innerHTML =
      "Something went wrong.";

    console.error(error);
  }
}