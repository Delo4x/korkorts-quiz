import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// hur många frågor du vill skapa
const TOTAL = 1000;

// lista på olika kategorier och exempel
const categories = ["Trafikregler", "Vägmärken", "Säkerhet", "Miljö", "Fordonskännedom"];

const questions = [];

for (let i = 1; i <= TOTAL; i++) {
  const category = categories[Math.floor(Math.random() * categories.length)];
  const question = {
    id: i,
    category,
    text: `Fråga ${i}: Vad gäller enligt ${category.toLowerCase()} nummer ${i}?`,
    image: "", // du kan lägga till /img/filnamn här om du vill ha bilder
    options: [
      `Alternativ A för fråga ${i}`,
      `Alternativ B för fråga ${i}`,
      `Alternativ C för fråga ${i}`
    ],
    correct: `Alternativ ${["A", "B", "C"][Math.floor(Math.random() * 3)]} för fråga ${i}`
  };
  questions.push(question);
}

// spara till data/questions.json
const outputPath = path.join(__dirname, "data", "questions.json");
fs.writeFileSync(outputPath, JSON.stringify(questions, null, 2), "utf-8");

console.log(`✅ Skapade ${TOTAL} frågor i ${outputPath}`);
