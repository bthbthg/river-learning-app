import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import {
  extractDocumentStructure,
  generateSourceGroundedSummary,
  generateSourceGroundedChunks,
  generateSourceGroundedQuiz,
  generateSourceGroundedMindMap,
  generateSourceGroundedVisualMath,
  generateSourceGroundedAudio,
  generateSourceGroundedChallenge,
  generateSourceGroundedLiteral,
  generateAdaptivePlan,
  generateAdaptedExplanation
} from "./src/services/DeterministicTransformer";

// Initialize Gemini Client lazily
let ai: GoogleGenAI | null = null;
function getAI() {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    ai = new GoogleGenAI({ apiKey: key });
  }
  return ai;
}

// Resilient Gemini Invocation with automatic fallback across supported model tiers
async function callGeminiWithFallback(params: {
  contents: any;
  systemInstruction?: string;
  responseMimeType?: string;
}): Promise<string | null> {
  if (!process.env.GEMINI_API_KEY) return null;

  const candidateModels = ["gemini-3.7-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
  const aiClient = getAI();

  for (const model of candidateModels) {
    try {
      const response = await aiClient.models.generateContent({
        model,
        contents: params.contents,
        config: {
          systemInstruction: params.systemInstruction,
          responseMimeType: params.responseMimeType,
        },
      });

      if (response && response.text) {
        return response.text;
      }
    } catch (err: any) {
      console.warn(`Gemini model ${model} notice (${err?.status || err?.code || err?.message}). Retrying with alternate model tier...`);
    }
  }
  return null;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Ensure JSON parsing and explicit UTF-8 response headers
  app.use(express.json());
  app.use((req, res, next) => {
    res.setHeader("Charset", "utf-8");
    next();
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.type("json").json({ status: "ok" });
  });

  // Understand / Analyze Material
  app.post("/api/material/understand", async (req, res) => {
    try {
      const { sourceText } = req.body;
      if (!sourceText || typeof sourceText !== "string") {
        return res.status(400).json({ error: "sourceText is required" });
      }

      const systemInstruction = `You are RIVER's Document Intelligence Engine.
Analyze the provided Vietnamese study text and extract its core structural components in clean JSON.
Preserve facts and terminology accurately.
Respond ONLY with a valid JSON object matching this schema:
{
  "title": "A short suitable title for this material",
  "subject": "e.g. Sinh học, Toán, Ngữ văn, Lịch sử, etc.",
  "summary": "1-2 sentence core overview",
  "concepts": ["Key concept 1", "Key concept 2"],
  "keyTerms": [
    {"term": "Term", "definition": "Brief definition from text"}
  ],
  "sections": [
    {"heading": "Section Heading", "keyPoints": ["Point 1", "Point 2"]}
  ],
  "hasMath": true or false
}`;

      const aiText = await callGeminiWithFallback({
        contents: sourceText,
        systemInstruction,
        responseMimeType: "application/json",
      });

      if (aiText) {
        try {
          const parsed = JSON.parse(aiText);
          return res.type("json").json(parsed);
        } catch (parseErr) {
          console.warn("Error parsing Gemini understand JSON, using deterministic parser:", parseErr);
        }
      }

      // High-quality deterministic, 100% source-grounded extraction
      const doc = extractDocumentStructure(sourceText);
      res.type("json").json({
        title: doc.title,
        subject: doc.subject,
        summary: doc.summary,
        concepts: doc.concepts,
        keyTerms: doc.keyTerms.map(kt => ({ term: kt.term, definition: kt.definition })),
        sections: doc.sections.map(s => ({ heading: s.heading, keyPoints: s.keyPoints })),
        hasMath: doc.mathFormulas.length > 0 || doc.subject === "Toán"
      });
    } catch (error: any) {
      console.error("Understand error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Multi-type Transformation endpoint
  app.post("/api/material/transform", async (req, res) => {
    try {
      const { sourceText, transformType, preferences, learnerContext } = req.body;
      const {
        chunkSize = "medium",
        readingSupport: prefReadingSupport = true,
        visualDensity = "balanced",
        ageRange: prefAge = "13-15",
      } = preferences || {};

      // Extract learner context for prompt injection
      const lc = learnerContext || {};
      const age = lc.ageRange || prefAge;
      const interests = (lc.interests || []).join(", ") || "cuộc sống hàng ngày";
      const isADHDStrong = lc.attentionSupport === "strong";
      const isADHDGentle = lc.attentionSupport === "gentle";
      const isDyslexia = lc.readingSupport === "strong";
      const isDyscalculia = lc.numericSupport === "strong";
      const isLiteral = lc.languageSupport === "strong";
      const isAgency = lc.agencySupport === "strong";
      const isCalmDensity = lc.calmDensity === true;

      if (!sourceText) {
        return res.status(400).json({ error: "sourceText is required" });
      }

      // Learner profile context block injected into ALL transform prompts
      const profileBlock = `
LEARNER PROFILE (use this to personalize output, do NOT diagnose or label):
- Age range: ${age}
- Interests and domain familiarity: ${interests}
- Attention support needed: ${isADHDStrong ? "YES – strong ADHD support" : isADHDGentle ? "gentle focus support" : "none"}
- Reading support needed: ${isDyslexia ? "YES – simpler sentences, highlight key terms, short paragraphs" : "standard"}
- Numeric support needed: ${isDyscalculia ? "YES – visual and concrete representations for numbers" : "standard"}
- Language support needed: ${isLiteral ? "YES – explicit, literal explanations with no ambiguity" : "standard"}
- Agency/autonomy: ${isAgency ? "YES – use choice-based, non-command language" : "standard"}
- Calm density: ${isCalmDensity ? "YES – reduce information density, one idea per section" : "standard"}

PERSONALIZATION RULES:
${isADHDStrong ? "- Use SHORT chunks (1 concept max per section). One concept, one example, one takeaway.\n- Never present more than 2 bullet points at once.\n- Use autonomy-supportive phrasing: 'Thử phần này nhé?', 'Muốn xem tiếp không?'\n- Draw examples from the learner's interests: " + interests : ""}
${isADHDGentle ? "- Keep sections concise. Prefer 2-3 sentence paragraphs. Encouraging tone." : ""}
${isDyslexia ? "- Use short sentences. Avoid complex vocabulary. Highlight key terms in bold." : ""}
${isDyscalculia ? "- Replace abstract numbers with concrete, visual explanations where possible." : ""}
${isLiteral ? "- Explain everything explicitly và literally. No idioms. No ambiguity." : ""}
${isAgency ? "- Use 'bạn có thể', 'nếu muốn', 'tùy bạn' instead of direct commands." : ""}
${interests !== "cuộc sống hàng ngày" ? `- Where naturally possible, draw analogies from: ${interests}` : ""}`;

      let systemInstruction = `You are RIVER's Adaptive Learning Transformation Engine.
Transform the provided Vietnamese study material into the requested representation.
Preserve facts faithfully from the source. Never invent facts.
Use gentle, encouraging, choice-based phrasing. Output strictly JSON.
${profileBlock}`;

      if (transformType === "chunk") {
        const chunkInstruction = isADHDStrong
          ? "Create VERY SHORT chunks — maximum 1 concept per chunk. Max 3 chunks for short material, max 5 for long. Each chunk has one key point and one example."
          : `Create ${isCalmDensity ? "4-5 concise" : "3-7"} focused chunks.`;
        systemInstruction += `
${chunkInstruction}
Respond with JSON matching:
{
  "type": "chunk",
  "chunks": [
    {
      "step": 1,
      "title": "Tiêu đề phần",
      "summary": "Tóm lược dễ hiểu (1-2 câu${isADHDStrong ? ", ngắn gọn tối đa" : ""})",
      "keyPoint": "Điểm cốt lõi cần nhớ",
      "highlightKeywords": ["từ khóa 1", "từ khóa 2"],
      "example": "Ví dụ gần gũi${interests !== "cuộc sống hàng ngày" ? " liên quan đến " + interests : " thực tế"}"
    }
  ]
}`;
      } else if (transformType === "summary") {
        systemInstruction += `
Respond with JSON matching:
{
  "type": "summary",
  "keyTakeaways": ["Ý chính 1", "Ý chính 2", "Ý chính 3"],
  "quickCheck": "1 câu hỏi tự kiểm tra nhanh",
  "glossary": [{"term": "từ khóa", "meaning": "giải nghĩa ngắn gọn"}]
}`;
      } else if (transformType === "quiz") {
        const qStyle = isLiteral
          ? "Make questions literal and explicit — no trick questions, no ambiguous phrasing."
          : isADHDStrong
          ? "Make questions short and direct. One clear question at a time."
          : "Mix easy and medium difficulty.";
        systemInstruction += `
${qStyle}
Respond with JSON matching:
{
  "type": "quiz",
  "questions": [
    {
      "questionId": "q1",
      "question": "Nội dung câu hỏi dựa trên tài liệu",
      "options": ["Lựa chọn A", "Lựa chọn B", "Lựa chọn C", "Lựa chọn D"],
      "correctAnswer": "Lựa chọn chính xác (phải khớp 1 trong các lựa chọn)",
      "correctIndex": 0,
      "hint": "Gợi ý định hướng suy nghĩ nhẹ nhàng",
      "explanation": "Giải thích vì sao đúng dựa trên tài liệu nguồn"
    }
  ]
}`;
      } else if (transformType === "literal") {
        systemInstruction += `
Respond with JSON matching:
{
  "type": "literal",
  "directMeaning": "Nghĩa trực tiếp, nghĩa đen rõ ràng từng câu chữ",
  "figurativeMeaning": "Nghĩa hình tượng / ẩn dụ / thông điệp sâu hơn (nếu có)",
  "context": "Bối cảnh thực tế và lưu ý cách hiểu chuẩn xác",
  "concreteExamples": ["Ví dụ thực tế 1", "Ví dụ thực tế 2"]
}`;
      } else if (transformType === "visualMath") {
        systemInstruction += `
Respond with JSON matching:
{
  "type": "visualMath",
  "title": "Chuyển đổi bài toán sang trực quan",
  "formula": "Công thức cốt lõi",
  "steps": [
    {"stepNumber": 1, "title": "Bước 1", "description": "Mô tả bước", "mathExpr": "Biểu thức"},
    {"stepNumber": 2, "title": "Bước 2", "description": "Mô tả bước", "mathExpr": "Biểu thức"}
  ],
  "visualModel": {
    "type": "fraction_or_percentage_bar",
    "total": 100,
    "highlightedPortion": 15,
    "label": "Mô hình tỷ lệ"
  },
  "practicalTakeaway": "Ứng dụng vào cuộc sống"
}`;
      } else if (transformType === "audio") {
        systemInstruction += `
Respond with JSON matching:
{
  "type": "audio",
  "title": "Kịch bản nghe & đọc kèm",
  "estimatedSeconds": 90,
  "spokenScript": "Toàn bộ bài giảng được viết theo giọng đọc ấm áp, tự nhiên, nhịp điệu thong thả.",
  "sections": [
    {"timestamp": "0:00", "title": "Mở đầu", "text": "Đoạn 1..."},
    {"timestamp": "0:45", "title": "Trọng tâm", "text": "Đoạn 2..."}
  ]
}`;
      } else if (transformType === "diagram") {
        systemInstruction += `
Respond with JSON matching:
{
  "type": "diagram",
  "title": "Sơ đồ khái niệm",
  "root": "Chủ đề trung tâm",
  "branches": [
    {
      "name": "Nhánh 1",
      "items": ["Chi tiết 1a", "Chi tiết 1b"]
    },
    {
      "name": "Nhánh 2",
      "items": ["Chi tiết 2a", "Chi tiết 2b"]
    }
  ]
}`;
      } else if (transformType === "challenge") {
        const challengeInterest = interests !== "cuộc sống hàng ngày"
          ? `The scenario should be grounded in a context related to: ${interests}.`
          : "";
        systemInstruction += `
${challengeInterest}
Respond with JSON matching:
{
  "type": "challenge",
  "scenario": "Tình huống thực tế áp dụng kiến thức tài liệu",
  "mission": "Nhiệm vụ bạn cần giải quyết",
  "clues": ["Manh mối 1", "Manh mối 2"],
  "reflection": "Câu hỏi mở để rút ra kết luận"
}`;
      } else {
        systemInstruction += `
Respond with JSON matching:
{
  "type": "lesson",
  "title": "Tiêu đề bài học",
  "objective": "Mục tiêu nắm vững",
  "estimatedMinutes": 10,
  "sections": [
    {"type": "intro", "content": "Nội dung giới thiệu ngắn"},
    {"type": "explanation", "content": "Nội dung giải thích chi tiết"},
    {"type": "example", "content": "Ví dụ minh họa dễ hiểu"}
  ],
  "questions": [
    {
      "question": "Câu hỏi kiểm tra",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "A",
      "hint": "Gợi ý",
      "explanation": "Giải thích"
    }
  ]
}`;
      }

      const aiText = await callGeminiWithFallback({
        contents: `Nội dung tài liệu nguồn:\n\n${sourceText}`,
        systemInstruction,
        responseMimeType: "application/json",
      });

      if (aiText) {
        try {
          const parsed = JSON.parse(aiText);
          return res.type("json").json(parsed);
        } catch (parseErr) {
          console.warn("Error parsing Gemini transform JSON, using deterministic transformer:", parseErr);
        }
      }

      // 100% SOURCE-GROUNDED DETERMINISTIC FALLBACK RESPONSES
      if (transformType === "chunk") {
        return res.type("json").json(generateSourceGroundedChunks(sourceText, null, learnerContext));
      } else if (transformType === "quiz") {
        return res.type("json").json(generateSourceGroundedQuiz(sourceText, null));
      } else if (transformType === "literal") {
        return res.type("json").json(generateSourceGroundedLiteral(sourceText, null));
      } else if (transformType === "visualMath") {
        return res.type("json").json(generateSourceGroundedVisualMath(sourceText, null));
      } else if (transformType === "audio") {
        return res.type("json").json(generateSourceGroundedAudio(sourceText, null));
      } else if (transformType === "challenge") {
        return res.type("json").json(generateSourceGroundedChallenge(sourceText, null, learnerContext));
      } else if (transformType === "diagram") {
        const mm = generateSourceGroundedMindMap(sourceText, null, learnerContext);
        return res.type("json").json({
          type: "diagram",
          title: mm.root.label,
          root: mm.root.label,
          branches: mm.root.children.map(c => ({
            name: c.label,
            items: c.children.map(sub => sub.label)
          }))
        });
      } else {
        return res.type("json").json(generateSourceGroundedSummary(sourceText, null));
      }
    } catch (error: any) {
      console.error("Transform error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Rich Mind Map endpoint — generates structured node tree from source material
  app.post("/api/material/mindmap", async (req, res) => {
    try {
      const { sourceText, materialId, understanding, learnerContext } = req.body;
      if (!sourceText) {
        return res.status(400).json({ error: "sourceText is required" });
      }

      const lc = learnerContext || {};
      const interests = (lc.interests || []).join(", ") || "";
      const isADHD = lc.attentionSupport === "strong" || lc.attentionSupport === "gentle";

      const systemInstruction = `You are RIVER's Mind Map Generator.
Extract the REAL structural hierarchy of the provided Vietnamese study material into a mind map.
Do NOT invent concepts not present in the source text.
Preserve factual accuracy.
${isADHD ? "Keep nodes SHORT — max 5 words per label. Limit depth to 2 levels." : "Use clear, readable labels."}
${interests ? "Where appropriate, add a brief real-world example from: " + interests : ""}

Respond ONLY with a valid JSON object matching:
{
  "root": {
    "id": "root",
    "label": "Main topic (short, ≤6 words)",
    "definition": "1 sentence definition from source",
    "children": [
      {
        "id": "c1",
        "label": "Major concept 1",
        "definition": "Brief definition from source text",
        "example": "Concrete example or analogy (optional)",
        "sourceExcerpt": "Short direct quote from source (optional)",
        "relationType": "component",
        "children": [
          {
            "id": "c1a",
            "label": "Sub-detail 1a",
            "definition": "Brief clarification",
            "relationType": "general"
          }
        ]
      }
    ]
  }
}
relationType must be one of: cause, effect, sequence, component, comparison, general`;

      const contextText = understanding
        ? `Tài liệu:\n${sourceText}\n\nPhân tích sẵn có:\n${JSON.stringify(understanding)}`
        : sourceText;

      const aiText = await callGeminiWithFallback({
        contents: contextText,
        systemInstruction,
        responseMimeType: "application/json",
      });

      if (aiText) {
        try {
          const parsed = JSON.parse(aiText);
          return res.type("json").json({
            materialId,
            root: parsed.root,
            generatedAt: Date.now(),
          });
        } catch (e) {
          console.warn("Mind map parse error:", e);
        }
      }

      // 100% SOURCE-GROUNDED DETERMINISTIC MIND MAP
      const mm = generateSourceGroundedMindMap(sourceText, understanding, learnerContext);
      mm.materialId = materialId || mm.materialId;
      res.type("json").json(mm);
    } catch (error: any) {
      console.error("Mindmap error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Real Nano Banana 2 Image Generation endpoint
  // Model: gemini-3.1-flash-image
  app.post("/api/visual/generate", async (req, res) => {
    try {
      const { materialId, conceptId, conceptLabel, sourceExcerpt, subject, visualType } = req.body;
      if (!conceptLabel) {
        return res.status(400).json({ success: false, reason: "No concept provided" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.type("json").json({
          success: false,
          reason: "image_generation_unavailable",
          message: "GEMINI_API_KEY is not configured on server",
          conceptId,
          conceptLabel,
          visualType: visualType || "process",
          generatedAt: Date.now(),
        });
      }

      const imagePrompt = `Clean, modern, minimal educational illustration explaining the concept for Vietnamese students.
Subject: ${subject || "General Science"}
Topic Concept: "${conceptLabel}"
Source Details: "${sourceExcerpt || conceptLabel}"
Visual Type: ${visualType || "process"}
Style: Clear educational illustration, restrained color palette with soft indigo and pastel purple accents, flat vector aesthetic, crisp lines, uncluttered, no photorealism, no 3D rendering, portrait mobile-friendly diagram, highly legible and academically trustworthy.`;

      const aiClient = getAI();

      // 1. Try generateImages with Nano Banana 2: gemini-3.1-flash-image
      try {
        const imageRes = await aiClient.models.generateImages({
          model: "gemini-3.1-flash-image",
          prompt: imagePrompt,
          config: {
            numberOfImages: 1,
            outputMimeType: "image/png",
            aspectRatio: "1:1",
          }
        });

        if (imageRes?.generatedImages?.[0]?.image?.imageBytes) {
          const imageBytes = imageRes.generatedImages[0].image.imageBytes;
          return res.type("json").json({
            success: true,
            model: "gemini-3.1-flash-image",
            cacheKey: `${materialId}_${conceptId}_${visualType}`,
            imageUrl: `data:image/png;base64,${imageBytes}`,
            imageData: imageBytes,
            mimeType: "image/png",
            conceptId,
            conceptLabel,
            visualType,
            prompt: imagePrompt,
            generatedAt: Date.now(),
          });
        }
      } catch (genErr: any) {
        console.warn(`Nano Banana 2 generateImages notice (${genErr?.message || genErr}). Retrying generateContent...`);
      }

      // 2. Fallback to generateContent for image models if applicable
      try {
        const contentRes = await aiClient.models.generateContent({
          model: "gemini-3.1-flash-image",
          contents: imagePrompt,
        });
        const parts = (contentRes as any)?.candidates?.[0]?.content?.parts || [];
        for (const part of parts) {
          if (part.inlineData?.data) {
            const mime = part.inlineData.mimeType || "image/png";
            return res.type("json").json({
              success: true,
              model: "gemini-3.1-flash-image",
              cacheKey: `${materialId}_${conceptId}_${visualType}`,
              imageUrl: `data:${mime};base64,${part.inlineData.data}`,
              imageData: part.inlineData.data,
              mimeType: mime,
              conceptId,
              conceptLabel,
              visualType,
              prompt: imagePrompt,
              generatedAt: Date.now(),
            });
          }
        }
      } catch (contentErr: any) {
        console.warn(`Nano Banana 2 generateContent notice:`, contentErr?.message || contentErr);
      }

      // 3. Graceful failure response when image model is unavailable
      res.type("json").json({
        success: false,
        reason: "image_generation_unavailable",
        message: "Nano Banana 2 image model temporarily unavailable",
        conceptId,
        conceptLabel,
        visualType: visualType || "process",
        generatedAt: Date.now(),
      });
    } catch (error: any) {
      console.error("Visual generation error:", error);
      res.status(500).json({
        success: false,
        reason: "image_generation_error",
        error: error.message
      });
    }
  });


  // Adaptive Learning Plan Generator Endpoint
  app.post("/api/material/adaptive-plan", async (req, res) => {
    try {
      const { sourceText, materialId, learnerContext, materialUnderstanding } = req.body;
      if (!sourceText) {
        return res.status(400).json({ error: "sourceText is required" });
      }

      const lc = learnerContext || {};
      const interests = (lc.interests || []).join(", ") || "đời sống thực tế";
      const isADHD = lc.attentionSupport === "strong" || lc.attentionSupport === "gentle";

      const systemInstruction = `You are RIVER's Adaptive Learning Decision Engine.
Given this study material and the learner's context, determine the optimal PEDAGOGICAL PLAN for teaching this learner.
Output strictly JSON matching this structure:
{
  "recommendedRepresentation": "chunk" | "visualMath" | "diagram" | "summary" | "literal" | "audio",
  "sessionGoal": "Clear concise learning objective",
  "estimatedMinutes": 5 to 15,
  "adaptationReasons": ["Reason 1 why this fits the learner", "Reason 2 based on material concepts"],
  "learningPacing": "micro_step" | "guided_chunks" | "standard_flow",
  "practiceDensity": "immediate_micro" | "post_concept",
  "concepts": [
    {
      "id": "concept_1",
      "title": "Concept Name",
      "keyPoint": "Core essence",
      "priority": "high" | "medium",
      "needsVisual": true | false,
      "visualType": "diagram" | "process" | "math",
      "exampleAnalogyDomain": "${interests}"
    }
  ]
}

LEARNER CONTEXT:
- Attention: ${isADHD ? "ADHD strong focus support needed" : "standard"}
- Reading: ${lc.readingSupport || "standard"}
- Numeric: ${lc.numericSupport || "standard"}
- Language: ${lc.languageSupport || "standard"}
- Energy: ${lc.currentEnergy || "medium"}
- Available time: ${lc.preferredSessionLength || 10} mins
- Interests: ${interests}`;

      const aiText = await callGeminiWithFallback({
        contents: `Tài liệu học tập:\n${sourceText}\n\nPhân tích:\n${JSON.stringify(materialUnderstanding || {})}`,
        systemInstruction,
        responseMimeType: "application/json",
      });

      if (aiText) {
        try {
          const parsed = JSON.parse(aiText);
          const fallback = generateAdaptivePlan(sourceText, materialUnderstanding, learnerContext, materialId);
          return res.type("json").json({
            success: true,
            plan: {
              ...fallback,
              ...parsed,
              planId: `plan_${materialId || 'custom'}_${Date.now()}`,
              materialId: materialId || 'custom',
              learnerContext: lc,
              activities: fallback.activities,
              generatedAt: Date.now()
            }
          });
        } catch (e) {
          console.warn("Adaptive plan parse notice:", e);
        }
      }

      // 100% deterministic fallback
      const plan = generateAdaptivePlan(sourceText, materialUnderstanding, learnerContext, materialId);
      res.type("json").json({ success: true, plan });
    } catch (error: any) {
      console.error("Adaptive plan error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // The Golden AI Moment: In-Lesson Struggle / Error Adaptation Endpoint
  app.post("/api/lesson/adapt-explanation", async (req, res) => {
    try {
      const { conceptTitle, questionPrompt, wrongAnswer, contextSnippet, learnerContext } = req.body;
      if (!conceptTitle) {
        return res.status(400).json({ error: "conceptTitle is required" });
      }

      const lc = learnerContext || {};
      const interests = (lc.interests || []).join(", ") || "đời sống";

      const systemInstruction = `You are RIVER's Adaptive Repair Tutor.
The learner answered a question incorrectly. Classify the root cause and provide a FRESH, CONCRETE alternative explanation for the SAME concept.
Do NOT repeat the old text. Use a vivid real-world analogy (from ${interests}), visual step breakdown, or simplified literal meaning.

Respond ONLY with JSON:
{
  "classification": "misconception" | "low_confidence" | "visual_need" | "term_confusion" | "step_confusion",
  "conceptTitle": "${conceptTitle}",
  "headline": "Thử nhìn theo cách này nhé?",
  "adaptedContent": "Crystal-clear, warm alternative explanation (1-2 sentences)",
  "adaptedRepresentation": "analogy" | "visual_step" | "literal" | "chunk",
  "analogyOrModel": "Concrete interest-grounded analogy or formula model",
  "quickCheckHint": "Gentle guiding hint for retry"
}`;

      const aiText = await callGeminiWithFallback({
        contents: `Khái niệm: ${conceptTitle}\nCâu hỏi: ${questionPrompt || ""}\nCâu trả lời sai: ${wrongAnswer || ""}\nNgữ cảnh tài liệu: ${contextSnippet || ""}`,
        systemInstruction,
        responseMimeType: "application/json",
      });

      if (aiText) {
        try {
          const parsed = JSON.parse(aiText);
          return res.type("json").json({ success: true, adaptedExplanation: parsed });
        } catch (e) {
          console.warn("Adapt explanation parse notice:", e);
        }
      }

      // 100% deterministic fallback
      const adaptedExplanation = generateAdaptedExplanation({
        conceptTitle,
        questionPrompt,
        wrongAnswer,
        contextSnippet,
        learnerContext
      });
      res.type("json").json({ success: true, adaptedExplanation });
    } catch (error: any) {
      console.error("Adapt explanation error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // AI Tutor Ask Endpoint
  app.post("/api/tutor/ask", async (req, res) => {
    try {
      const { question, context, history } = req.body;
      if (!question) {
        return res.status(400).json({ error: "question is required" });
      }

      const systemInstruction = `You are Gia sư Sông Hồng (RIVER AI Tutor).
You are a warm, patient, concise, and academically trustworthy learning companion for Vietnamese students.
Answer questions accurately based on the provided learning context.
Keep answers concise (2-4 sentences max unless asked for detail).
Use gentle encouragement.`;

      const prompt = `Context: ${context || "Tài liệu học tập"}\nUser question: ${question}`;
      const answer = await callGeminiWithFallback({
        contents: prompt,
        systemInstruction,
      });

      if (answer) {
        return res.type("json").json({ answer });
      }

      res.type("json").json({
        answer: "Chào bạn, RIVER đang ghi nhận câu hỏi của bạn. Dựa trên nội dung tài liệu, bạn có thể chú ý đến các khái niệm cốt lõi và các mối liên hệ thực tế đã được nêu trong bài nhé!"
      });
    } catch (error: any) {
      console.error("Tutor error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Serve Vite in development or static build in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`RIVER server is running on http://localhost:${PORT}`);
  });
}

startServer();
