// src/llm/webllm.ts

import * as webllm from "@mlc-ai/web-llm";

let engine: webllm.MLCEngine | null = null;
let enginePromise: Promise<webllm.MLCEngine> | null = null;

const MODEL = "Qwen2.5-1.5B-Instruct-q4f16_1-MLC";

export const initLLM = async (): Promise<webllm.MLCEngine> => {

  if (engine) return engine;

  if (enginePromise) return enginePromise;

  console.log("🚀 Loading WebLLM...");

  enginePromise = webllm.CreateMLCEngine(
    MODEL,
    {
      initProgressCallback: (info) => {
        console.log("📦", info);
      }
    }
  ).then(async (eng) => {

    engine = eng;

    console.log("🔥 WebLLM loaded");

    // warmup (ускоряет первый ответ)
    await eng.chat.completions.create({
      messages: [
        { role: "user", content: "Hello" }
      ],
      max_tokens: 5
    });

    console.log("⚡ WebLLM warmed up");

    return eng;
  });

  return enginePromise;
};


export const askLLM = async (
  context: string,
  question: string
) => {

  const eng = await initLLM();

  const completion = await eng.chat.completions.create({

    messages: [

      {
        role: "system",
        content:
          "Отвечай используя только переданный контекст. Если ответа нет — скажи что в документах нет информации."
      },

      {
        role: "user",
        content:
`Контекст:
${context}

Вопрос:
${question}`
      }

    ],

    temperature: 0.2,
    max_tokens: 300
  });

  return completion.choices[0].message.content ?? "";
};