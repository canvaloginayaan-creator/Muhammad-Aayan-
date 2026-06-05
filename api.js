async function callGemini(question) {
  const response = await fetch(
    `${CONFIG.API_URL}?key=${CONFIG.API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: question }
            ]
          }
        ]
      })
    }
  );

  return await response.json();
}