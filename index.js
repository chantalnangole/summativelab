document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("wordInput");
  const resultDiv = document.getElementById("result");
  const errorDiv = document.getElementById("error");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const word = input.value.trim();
    if (!word) return;

    try {
      errorDiv.textContent = "";

      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );

      if (!res.ok) throw new Error("Word not found");

      const data = await res.json();

      resultDiv.innerHTML = `
        <h2>${data[0].word}</h2>
        <p>${data[0].meanings[0].definitions[0].definition}</p>
      `;

    } catch (err) {
      errorDiv.textContent = err.message;
      resultDiv.innerHTML = "";
    }
  });
});