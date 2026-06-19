async function translateText() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (text.trim() === "") {
        alert("Please enter some text.");
        return;
    }

    try {
        const response = await fetch("https://translate.argosopentech.com/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                q: text,
                source: source,
                target: target,
                format: "text"
            })
        });

        const data = await response.json();

        document.getElementById("outputText").value = data.translatedText;

    } catch (error) {
        alert("Translation failed. Please check your internet connection.");
        console.error(error);
    }
}