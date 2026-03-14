import { Ollama } from "ollama";

async function runOllama() {
  const ollama = new Ollama();

  try {
    const response = await ollama.generate({
      model: "gemma3:4b",
      prompt: "What is your name?",
    });

    console.log(response.response);
  } catch (error) {
    console.error("Error:", error);
  }
}

// runOllama();

async function runOllamaChat() {
  const ollama = new Ollama();
  try {
    const response = await ollama.chat({
      model: "gemma3:4b",
      messages: [
        {
          role: "system",
          content: "Your are AI Assistant and your name is Admiral",
        },
        { role: "user", content: "What is your name?" },
      ],
    });

    console.log(response.message.content);
  } catch (error) {
    console.error("Error:", error);
  }
}
// runOllamaChat();

async function runOllamaStream() {
  const ollama = new Ollama();

  try {
    const response = await ollama.generate({
      model: "gemma3:4b",
      prompt: "What is your name?",
      stream: true,
    });

    console.log(response.itr);
  } catch (error) {
    console.error("Error:", error);
  }
}

runOllamaStream();
