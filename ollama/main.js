// import { Ollama } from "ollama";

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

// import ollama from "ollama";

async function runOllamaStream() {
  try {
    const response = await ollama.chat({
      model: "gemma3:4b",
      messages: [{ role: "user", content: "What is your name?" }],
      stream: true,
    });

    for await (const part of response) {
      process.stdout.write(part.message.content);
    }

    console.log("End response\n");
  } catch (error) {
    console.error(error);
  }
}

// runOllamaStream();

async function streamInBrowser() {
  const response = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gemma3:4b",
      messages: [{ role: "user", content: "Hello!" }],
      stream: true,
    }),
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split("\n");

    for (const line of lines) {
      if (line.trim() === "") continue;
      try {
        const json = JSON.parse(line);
        if (json.message && json.message.content) {
          process.stdout.write(json.message.content);
        }
      } catch (e) {
        console.error(error);
      }
    }
  }
}

streamInBrowser();
