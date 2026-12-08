import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import JSZip from "jszip";

export const runtime = "nodejs";
export const maxDuration = 60;

async function extractPptxText(buffer: ArrayBuffer): Promise<string> {
  const zip = await JSZip.loadAsync(buffer);
  const slideFiles = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
    .sort((a, b) => {
      const na = parseInt(a.match(/\d+/)?.[0] || "0", 10);
      const nb = parseInt(b.match(/\d+/)?.[0] || "0", 10);
      return na - nb;
    });

  const chunks: string[] = [];
  for (const path of slideFiles) {
    const xml = await zip.files[path].async("string");
    const texts = Array.from(xml.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)).map((m) =>
      m[1]
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
    );
    if (texts.length) chunks.push(texts.join(" "));
  }
  return chunks.join("\n\n").slice(0, 35000);
}

const SYSTEM_PROMPT = `Eres un profesor experto en Redes de Computadores y certificación Cisco CCNA.
Analiza el material de clase entregado por el estudiante y genera material de estudio verificado en español.
Devuelve EXCLUSIVAMENTE un JSON válido con esta estructura exacta:
{
  "flashcards": [
    { "front": "Concepto o comando Cisco breve", "back": "Explicación clara, precisa y técnica", "tag": "Tema" }
  ],
  "mcq": [
    {
      "q": "Pregunta de examen estilo Cisco CCNA",
      "options": ["Opción A", "Opción B", "Opción C", "Opción D"],
      "answer": 0,
      "explain": "Por qué esa opción es la correcta"
    }
  ]
}
Genera entre 5 y 10 flashcards y entre 5 y 8 preguntas de selección múltiple (con exactamente 4 opciones cada una y answer entre 0 y 3).`;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Falta configurar GEMINI_API_KEY en las variables de entorno de Vercel." },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const notes = (formData.get("notes") as string | null)?.trim() || "";

    if (!file && !notes) {
      return NextResponse.json(
        { error: "Sube un archivo (.pptx, .pdf, .txt) o pega tus apuntes." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const parts: Array<
      | { text: string }
      | { inlineData: { mimeType: string; data: string } }
    > = [{ text: SYSTEM_PROMPT }];

    let sourceName = "Mis Apuntes";

    if (file) {
      sourceName = file.name;
      const lower = file.name.toLowerCase();
      const arrayBuffer = await file.arrayBuffer();

      if (lower.endsWith(".pptx")) {
        const extracted = await extractPptxText(arrayBuffer);
        if (!extracted.trim()) {
          return NextResponse.json(
            { error: "No se pudo extraer texto del PPTX (verifica que no sea solo imágenes)." },
            { status: 400 }
          );
        }
        parts.push({ text: `Contenido extraído de la presentación ${file.name}:\n\n${extracted}` });
      } else if (lower.endsWith(".pdf")) {
        const base64Pdf = Buffer.from(arrayBuffer).toString("base64");
        parts.push({ inlineData: { mimeType: "application/pdf", data: base64Pdf } });
      } else {
        const textContent = Buffer.from(arrayBuffer).toString("utf-8").slice(0, 35000);
        parts.push({ text: `Contenido del archivo ${file.name}:\n\n${textContent}` });
      }
    }

    if (notes) {
      parts.push({ text: `Apuntes adicionales del estudiante:\n\n${notes.slice(0, 20000)}` });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts }],
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const rawText = response.text || "{}";
    const parsed = JSON.parse(rawText);

    const stamp = Date.now();
    const flashcards = (Array.isArray(parsed.flashcards) ? parsed.flashcards : []).map(
      (f: { front?: string; back?: string; tag?: string }, i: number) => ({
        id: `fc_${stamp}_${i}`,
        front: String(f.front || "Concepto"),
        back: String(f.back || ""),
        tag: String(f.tag || sourceName.slice(0, 16)),
      })
    );

    const mcq = (Array.isArray(parsed.mcq) ? parsed.mcq : [])
      .filter((m: { options?: unknown[] }) => Array.isArray(m.options) && m.options.length === 4)
      .map(
        (m: { q?: string; options: string[]; answer?: number; explain?: string }, i: number) => ({
          id: `mcq_${stamp}_${i}`,
          q: String(m.q || ""),
          options: m.options.map(String),
          answer: Math.min(3, Math.max(0, Number(m.answer) || 0)),
          explain: String(m.explain || ""),
        })
      );

    return NextResponse.json({ sourceName, flashcards, mcq });
  } catch (err) {
    console.error("Error in /api/analyze-material:", err);
    return NextResponse.json(
      { error: "Ocurrió un error al analizar el archivo con Gemini API." },
      { status: 500 }
    );
  }
}
