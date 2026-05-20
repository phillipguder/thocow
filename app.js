const form = document.querySelector("#translator-form");
const input = document.querySelector("#prompt");
const messages = document.querySelector("#messages");
const promptActions = document.querySelectorAll("[data-prompt]");
const newContextButton = document.querySelector(".tool-button");

const cowWordByLength = (word) => {
  const cleanLength = [...word.normalize("NFC")].length;

  if (cleanLength <= 2) return "mu";
  if (cleanLength <= 3) return "muu";
  if (cleanLength <= 5) return "muuu";
  return "muuuu";
};

const matchCase = (original, translated) => {
  if (!original) return translated;
  return original[0] === original[0].toUpperCase()
    ? translated[0].toUpperCase() + translated.slice(1)
    : translated;
};

const translateToCow = (text) => {
  const translated = text.replace(/\p{L}[\p{L}\p{M}'-]*/gu, (word) =>
    matchCase(word, cowWordByLength(word)),
  );

  return translated.trim() || "Mu.";
};

const copyText = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.className = "copy-helper";
  document.body.append(helper);
  helper.select();
  document.execCommand("copy");
  helper.remove();
};

const addMessage = (content, type) => {
  document.body.classList.add("has-messages");

  const article = document.createElement("article");
  article.className = `message ${type}`;

  if (type === "bot") {
    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "🐮";
    article.append(avatar);
  }

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const paragraph = document.createElement("p");
  paragraph.textContent = content;
  bubble.append(paragraph);
  article.append(bubble);

  if (type === "bot") {
    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "copy-button";
    copyButton.setAttribute("aria-label", "Copiar resposta");
    copyButton.textContent = "Copiar";

    copyButton.addEventListener("click", async () => {
      try {
        await copyText(content);
        copyButton.textContent = "Copiado";
        window.setTimeout(() => {
          copyButton.textContent = "Copiar";
        }, 1400);
      } catch {
        copyButton.textContent = "Erro";
        window.setTimeout(() => {
          copyButton.textContent = "Copiar";
        }, 1400);
      }
    });

    article.append(copyButton);
  }

  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
};

const resizeInput = () => {
  input.style.height = "auto";
  input.style.height = `${input.scrollHeight}px`;
};

input.addEventListener("input", resizeInput);

promptActions.forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt;
    resizeInput();
    input.focus();
  });
});

newContextButton.addEventListener("click", () => {
  messages.replaceChildren();
  document.body.classList.remove("has-messages");
  input.value = "";
  resizeInput();
  input.focus();
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";
  resizeInput();

  window.setTimeout(() => {
    addMessage(translateToCow(text), "bot");
  }, 220);
});

resizeInput();
