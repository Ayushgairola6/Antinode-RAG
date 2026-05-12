// src/utils.js
import { pipeline, AutoTokenizer } from "@huggingface/transformers";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import dotenv from "dotenv";
dotenv.config();

// ---------- Embedding model + tokenizer ----------
export const embedder = await pipeline(
  "feature-extraction",
  "Xenova/gte-small",
  { dtype: "q4", device: "cpu" }
);
export const tokenizer = await AutoTokenizer.from_pretrained(
  "Xenova/gte-small"
);

export function cosineSimilarity(vecA, vecB) {
  let dot = 0,
    normA = 0,
    normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// ---------- Safe chunk creation ----------
export async function CreateChunks(markdown) {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 800,
    chunkOverlap: 100,
  });
  const rawChunks = await splitter.splitText(markdown);

  const MAX_TOKENS = 500;
  const safeChunks = [];
  for (const chunk of rawChunks) {
    const enc = tokenizer.encode(chunk, { truncation: false });
    if (enc.length <= MAX_TOKENS) {
      safeChunks.push(chunk);
    } else {
      for (let i = 0; i < enc.length; i += MAX_TOKENS - 20) {
        const slice = enc.slice(i, i + MAX_TOKENS - 10);
        const text = tokenizer.decode(slice, { skip_special_tokens: true });
        if (text.trim()) safeChunks.push(text);
      }
    }
  }
  return safeChunks;
}
