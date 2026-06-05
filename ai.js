async function getAIAnswer(question) {
  const data = await callGemini(question);

  return data.candidates[0].content.parts[0].text;
}