import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;

// Public folder (CSS, bilder)
app.use(express.static(path.join(__dirname, "public")));

// HTML-sidor
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "views", "index.html")));
app.get("/quiz", (req, res) => res.sendFile(path.join(__dirname, "views", "quiz.html")));

// API (JSON)
app.get("/api/questions", (req, res) => {
  const raw = fs.readFileSync(path.join(__dirname, "data", "questions.json"), "utf-8");
  const all = JSON.parse(raw);

  // blanda ordningen (Fisher–Yates)
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }

  // ta t.ex. 40 slumpade frågor
  const selected = all.slice(0, 100);

  res.json(selected);
});


app.listen(PORT, () => console.log(`✅ Servern körs på http://localhost:${PORT}`));
