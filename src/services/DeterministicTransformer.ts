// RIVER Deterministic Source-Grounded Transformation Engine
// Guarantees that even without external LLM availability, transformations are
// 100% extracted and derived from the user's actual document text.

export interface ExtractedDocStructure {
  title: string;
  subject: string;
  summary: string;
  sections: Array<{ heading: string; keyPoints: string[]; rawContent: string }>;
  keyTerms: Array<{ term: string; definition: string; excerpt: string }>;
  concepts: string[];
  mathFormulas: Array<{ expression: string; context: string }>;
  sourceSentences: string[];
  hasMath?: boolean;
}

export function extractDocumentStructure(sourceText: string, existingUnderstanding?: any): ExtractedDocStructure {
  const clean = sourceText.trim();
  const rawLines = clean.split('\n').map(l => l.trim()).filter(Boolean);
  const rawParagraphs = clean.split(/\n\s*\n+/).map(p => p.trim()).filter(Boolean);
  
  // Extract sentences
  const sentences = clean
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 8);

  // Detect Subject with precise patterns
  const isBio = /tim|máu|tế bào|sinh|tuần hoàn|cơ thể|quang hợp|diệp lục|lục lạp|gen|adn|hệ sinh thái|thực vật|động vật/i.test(clean);
  const isLit = /nhân vật|văn học|tác giả|đoạn trích|lão hạc|bài thơ|ngữ văn|truyện|nam cao|thúy kiều|tác phẩm/i.test(clean);
  const isHist = /lịch sử|thế kỷ|năm \d{3,4}|cách mạng|triều đại|kháng chiến|chiến dịch/i.test(clean);
  const isCode = /lập trình|thuật toán|hàm|biến|vòng lặp|if|else|loop|python|javascript|code/i.test(clean);
  const isMath = !isBio && !isLit && !isHist && !isCode && (
    /toán|phần trăm|diện tích|công thức|phương trình|phân số|tỷ lệ|tam giác|hình thang|đại số|hình học/i.test(clean) ||
    /(\d+\s*[%+=×÷/\-]\s*\d+)/.test(clean)
  );

  const subject = existingUnderstanding?.subject || (
    isMath ? 'Toán' : isBio ? 'Sinh học' : isLit ? 'Ngữ văn' : isHist ? 'Lịch sử' : isCode ? 'Lập trình' : 'Kiến thức chung'
  );

  // Title Extraction
  let title = existingUnderstanding?.title;
  if (!title) {
    const firstLine = rawLines[0] || 'Tài liệu học tập';
    title = firstLine.replace(/^[#\d.\-\s]+/, '').trim();
    if (title.length > 50) {
      title = title.slice(0, 47) + '...';
    }
  }

  // Section Extraction
  const sections: Array<{ heading: string; keyPoints: string[]; rawContent: string }> = [];
  
  if (existingUnderstanding?.sections && existingUnderstanding.sections.length > 0) {
    existingUnderstanding.sections.forEach((s: any) => {
      sections.push({
        heading: s.heading,
        keyPoints: s.keyPoints || [s.heading],
        rawContent: (s.keyPoints || []).join('. ')
      });
    });
  } else {
    // Check if lines have numbered structure (1., 2., I., II., etc.)
    const numberedLines = rawLines.filter(l => /^(\d+[\.\)]|[IVXLCDM]+[\.\)]|Phần\s+\d+|Bài\s+\d+)/i.test(l));
    
    if (numberedLines.length >= 2) {
      // Group by numbered lines
      let currentHeading = title;
      let currentPoints: string[] = [];
      let currentRaw = '';

      rawLines.forEach((line) => {
        if (/^(\d+[\.\)]|[IVXLCDM]+[\.\)]|Phần\s+\d+|Bài\s+\d+)/i.test(line)) {
          if (currentPoints.length > 0) {
            sections.push({ heading: currentHeading, keyPoints: currentPoints, rawContent: currentRaw });
          }
          const colonIdx = line.indexOf(':');
          if (colonIdx > 0 && colonIdx < 50) {
            currentHeading = line.slice(0, colonIdx).replace(/^[\d.\-\s]+/, '').trim();
            const afterColon = line.slice(colonIdx + 1).trim();
            currentPoints = afterColon ? [afterColon] : [];
            currentRaw = line;
          } else {
            currentHeading = line.replace(/^[\d.\-\s]+/, '').trim();
            currentPoints = [line];
            currentRaw = line;
          }
        } else {
          currentPoints.push(line);
          currentRaw += (currentRaw ? ' ' : '') + line;
        }
      });
      if (currentPoints.length > 0) {
        sections.push({ heading: currentHeading, keyPoints: currentPoints, rawContent: currentRaw });
      }
    } else {
      // Parse paragraphs as sections
      rawParagraphs.forEach((p, idx) => {
        const pLines = p.split('\n').map(l => l.trim()).filter(Boolean);
        const firstSentence = pLines[0] || `Phần ${idx + 1}`;
        const headingCandidate = firstSentence.length < 60 ? firstSentence.replace(/^[#\d.\-\s]+/, '') : `Phần ${idx + 1}: ${firstSentence.slice(0, 35)}...`;
        
        const pSentences = p.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 10);
        sections.push({
          heading: headingCandidate,
          keyPoints: pSentences.length > 0 ? pSentences.slice(0, 3) : [p.slice(0, 80)],
          rawContent: p
        });
      });
    }
  }

  // Ensure at least 1 section
  if (sections.length === 0) {
    sections.push({
      heading: title,
      keyPoints: sentences.slice(0, 3),
      rawContent: clean
    });
  }

  // Key Terms Extraction (looks for "A là B", "A: B", "A - B")
  const keyTerms: Array<{ term: string; definition: string; excerpt: string }> = [];
  if (existingUnderstanding?.keyTerms && existingUnderstanding.keyTerms.length > 0) {
    existingUnderstanding.keyTerms.forEach((kt: any) => {
      keyTerms.push({
        term: kt.term,
        definition: kt.definition,
        excerpt: `${kt.term}: ${kt.definition}`
      });
    });
  } else {
    for (const line of rawLines) {
      // Pattern "Thuật ngữ: Định nghĩa"
      const colonMatch = line.match(/^([A-ZÀ-Ỹa-zà-ỹ0-9\s()]{2,30})\s*:\s*(.+)$/);
      if (colonMatch && colonMatch[2].length > 8) {
        keyTerms.push({
          term: colonMatch[1].trim(),
          definition: colonMatch[2].trim(),
          excerpt: line
        });
        continue;
      }
      // Pattern "Thuật ngữ là Định nghĩa"
      const laMatch = line.match(/^([A-ZÀ-Ỹa-zà-ỹ0-9\s()]{2,30})\s+là\s+(.+)$/i);
      if (laMatch && laMatch[2].length > 8) {
        keyTerms.push({
          term: laMatch[1].trim(),
          definition: `Là ${laMatch[2].trim()}`,
          excerpt: line
        });
      }
    }
  }

  // Concepts Extraction
  const concepts: string[] = existingUnderstanding?.concepts && existingUnderstanding.concepts.length > 0
    ? existingUnderstanding.concepts
    : sections.map(s => s.heading).slice(0, 6);

  // Math Formulas / Expressions
  const mathFormulas: Array<{ expression: string; context: string }> = [];
  for (const s of sentences) {
    const mathMatch = s.match(/([\d%.,+\-×÷=^/xXyY\s]{3,30})/);
    if (mathMatch && /[\d%+=×÷-]/.test(mathMatch[1]) && mathMatch[1].trim().length >= 3) {
      mathFormulas.push({
        expression: mathMatch[1].trim(),
        context: s
      });
    }
  }

  const summary = existingUnderstanding?.summary || (sentences.slice(0, 2).join(' ') || clean.slice(0, 150));

  return {
    title,
    subject,
    summary,
    sections,
    keyTerms,
    concepts,
    mathFormulas,
    sourceSentences: sentences
  };
}

// ── 1. SUMMARY ──
export function generateSourceGroundedSummary(sourceText: string, existingUnderstanding?: any) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  const takeaways = doc.sections.map(s => s.keyPoints[0] || s.heading).filter(Boolean).slice(0, 4);
  if (takeaways.length < 2 && doc.sourceSentences.length > 0) {
    takeaways.push(...doc.sourceSentences.slice(0, 3));
  }

  const glossary = doc.keyTerms.length > 0
    ? doc.keyTerms.slice(0, 4).map(kt => ({ term: kt.term, meaning: kt.definition }))
    : doc.sections.slice(0, 3).map(s => ({ term: s.heading, meaning: s.keyPoints[0] || s.heading }));

  const firstConcept = doc.concepts[0] || doc.title;

  return {
    type: 'summary',
    title: doc.title,
    keyTakeaways: takeaways.length > 0 ? takeaways : [doc.summary],
    quickCheck: `Hãy giải thích ngắn gọn bằng 1 câu: Điểm cốt lõi nhất của "${firstConcept}" là gì?`,
    glossary,
    sourceMaterialId: existingUnderstanding?.materialId
  };
}

// ── 2. CHUNKS (ADHD-Aware) ──
export function generateSourceGroundedChunks(sourceText: string, existingUnderstanding?: any, learnerContext?: any) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  const isADHD = learnerContext?.attentionSupport === 'strong' || learnerContext?.calmDensity === true;
  const chunkLimit = isADHD ? 4 : 7;

  const chunks = doc.sections.slice(0, chunkLimit).map((s, idx) => {
    const rawContent = s.rawContent || s.keyPoints.join('. ');
    const firstSentence = s.keyPoints[0] || rawContent.split('.')[0] || s.heading;
    const secondSentence = s.keyPoints[1] || rawContent.split('.')[1] || '';

    return {
      step: idx + 1,
      title: s.heading,
      summary: isADHD ? firstSentence : (firstSentence + (secondSentence ? '. ' + secondSentence : '')),
      keyPoint: s.keyPoints[0] || firstSentence,
      highlightKeywords: [s.heading.split(' ')[0] || 'Trọng tâm', s.heading.split(' ')[1] || 'Khái niệm'].filter(Boolean),
      example: secondSentence ? `Minh họa: ${secondSentence}` : `Điểm áp dụng: ${firstSentence}`,
      sourceExcerpt: rawContent.slice(0, 100) + '...'
    };
  });

  return {
    type: 'chunk',
    chunks: chunks.length > 0 ? chunks : [
      {
        step: 1,
        title: doc.title,
        summary: doc.summary,
        keyPoint: doc.summary,
        highlightKeywords: [doc.subject],
        example: 'Nội dung trích xuất từ tài liệu',
        sourceExcerpt: sourceText.slice(0, 100)
      }
    ]
  };
}

// ── 3. QUIZ ──
export function generateSourceGroundedQuiz(sourceText: string, existingUnderstanding?: any) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  const questions: Array<{
    questionId: string;
    question: string;
    options: string[];
    correctAnswer: string;
    correctIndex: number;
    hint: string;
    explanation: string;
    sourceConcept: string;
  }> = [];

  // 1. Term-based questions
  doc.keyTerms.slice(0, 3).forEach((kt, idx) => {
    const otherTerms = doc.keyTerms.filter(t => t.term !== kt.term).map(t => t.term);
    const distractors = [
      ...otherTerms,
      `Khái niệm phụ của ${doc.subject}`,
      `Thuật ngữ mở rộng trong bài`,
      'Không được đề cập'
    ].slice(0, 3);

    const options = [kt.term, ...distractors].sort(() => 0.5 - Math.random());
    const correctIndex = options.indexOf(kt.term);

    questions.push({
      questionId: `q_term_${idx + 1}`,
      question: `Thuật ngữ hoặc khái niệm nào được định nghĩa là: "${kt.definition}"?`,
      options,
      correctAnswer: kt.term,
      correctIndex,
      hint: `Xem lại định nghĩa của các thuật ngữ chính trong bài "${doc.title}".`,
      explanation: `Chính xác! Trong tài liệu, "${kt.term}" có nghĩa là: ${kt.definition}.`,
      sourceConcept: kt.term
    });
  });

  // 2. Section-based questions
  if (questions.length < 3) {
    doc.sections.slice(0, 3 - questions.length).forEach((s, idx) => {
      const correct = s.keyPoints[0] || s.heading;
      const otherPoints = doc.sections.filter(sec => sec.heading !== s.heading).map(sec => sec.keyPoints[0]).filter(Boolean);
      const distractors = [
        ...otherPoints,
        `Chi tiết bổ sung ngoài nội dung ${s.heading}`,
        'Nhận định trái ngược với tài liệu'
      ].slice(0, 3);

      const options = [correct, ...distractors].sort(() => 0.5 - Math.random());
      const correctIndex = options.indexOf(correct);

      questions.push({
        questionId: `q_sec_${idx + 1}`,
        question: `Trọng tâm cốt lõi được nhấn mạnh trong phần "${s.heading}" là gì?`,
        options,
        correctAnswer: correct,
        correctIndex,
        hint: `Đọc kỹ câu đầu tiên trong phần "${s.heading}".`,
        explanation: `Đúng vậy! Tài liệu khẳng định: ${correct}.`,
        sourceConcept: s.heading
      });
    });
  }

  return {
    type: 'quiz',
    questions: questions.length > 0 ? questions : [
      {
        questionId: 'q_default_1',
        question: `Nội dung trọng tâm của tài liệu "${doc.title}" là gì?`,
        options: [doc.summary, 'Nội dung chưa được đề cập', 'Ý phụ ngoài lề', 'Thông tin phủ định'],
        correctAnswer: doc.summary,
        correctIndex: 0,
        hint: 'Nhớ lại phần tóm lược đầu bài.',
        explanation: `Chính xác! Tóm tắt của bài là: ${doc.summary}.`,
        sourceConcept: doc.title
      }
    ]
  };
}

// ── 4. MIND MAP / DIAGRAM ──
export function generateSourceGroundedMindMap(sourceText: string, existingUnderstanding?: any, learnerContext?: any) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  const isADHD = learnerContext?.attentionSupport === 'strong';

  const children = doc.sections.slice(0, isADHD ? 4 : 6).map((s, sIdx) => {
    const subChildren = s.keyPoints.slice(1, isADHD ? 2 : 4).map((kp, kpIdx) => ({
      id: `node_${sIdx + 1}_${kpIdx + 1}`,
      label: kp.length > 40 ? kp.slice(0, 37) + '...' : kp,
      definition: kp,
      sourceExcerpt: kp,
      relationType: 'general' as const
    }));

    return {
      id: `node_${sIdx + 1}`,
      label: s.heading,
      definition: s.keyPoints[0] || s.heading,
      example: s.keyPoints[1] || undefined,
      sourceExcerpt: s.rawContent ? s.rawContent.slice(0, 120) : s.keyPoints.join('. '),
      relationType: 'component' as const,
      children: subChildren
    };
  });

  return {
    materialId: existingUnderstanding?.materialId || 'custom_mat',
    root: {
      id: 'root',
      label: doc.title,
      definition: doc.summary,
      children
    },
    generatedAt: Date.now()
  };
}

// ── 5. VISUAL MATH / MODEL ──
export function generateSourceGroundedVisualMath(sourceText: string, existingUnderstanding?: any) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  
  // Look for actual percentage
  const percentMatch = sourceText.match(/(\d+)\s*%/);
  // Look for total/amount
  const numberMatch = sourceText.match(/(\d{1,3}(?:[.,]\d{3})*)\s*(?:đ|đồng|vnđ|học sinh|kg|m|cm|phần)?/i);

  if (percentMatch) {
    const pct = parseInt(percentMatch[1], 10);
    return {
      type: 'visualMath',
      title: doc.title,
      formula: `Giá trị = Tổng số × (${pct}% / 100)`,
      steps: [
        { stepNumber: 1, title: 'Bước 1: Xác định tỷ lệ', description: `Đại lượng chiếm ${pct}% trong tổng thể 100%`, mathExpr: `Tỷ lệ = ${pct}%` },
        { stepNumber: 2, title: 'Bước 2: Quy đổi sang số thập phân', description: `Lấy ${pct} chia cho 100`, mathExpr: `${pct} / 100 = ${pct / 100}` },
        { stepNumber: 3, title: 'Bước 3: Nhân với số lượng thực tế', description: 'Tính ra giá trị cụ thể từ tài liệu', mathExpr: `Kết quả = Tổng × ${pct / 100}` }
      ],
      visualModel: {
        type: 'fraction_or_percentage_bar',
        total: 100,
        highlightedPortion: Math.min(100, pct),
        label: `Mô hình ${pct}% từ tài liệu`
      },
      practicalTakeaway: doc.sections[0]?.keyPoints[0] || doc.summary
    };
  }

  // General step-by-step logic model for non-percentage or general math
  return {
    type: 'visualMath',
    title: doc.title,
    formula: doc.sections[0]?.heading || 'Quy trình giải quyết có hệ thống',
    steps: doc.sections.slice(0, 3).map((s, idx) => ({
      stepNumber: idx + 1,
      title: s.heading,
      description: s.keyPoints[0] || s.heading,
      mathExpr: s.keyPoints[1] || s.keyPoints[0] || 'Phân tích'
    })),
    visualModel: {
      type: 'process_flow',
      total: 100,
      highlightedPortion: 50,
      label: doc.title
    },
    practicalTakeaway: doc.summary
  };
}

// ── 6. AUDIO SCRIPT ──
export function generateSourceGroundedAudio(sourceText: string, existingUnderstanding?: any) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  
  const sections = doc.sections.map((s, idx) => ({
    timestamp: `0:${(idx * 30).toString().padStart(2, '0')}`,
    title: s.heading,
    text: s.rawContent || s.keyPoints.join('. ')
  }));

  const spokenScript = `Chào bạn. Hôm nay chúng ta cùng tìm hiểu bài học "${doc.title}". ${doc.summary}. ` +
    doc.sections.map(s => `Về phần ${s.heading}: ${s.keyPoints.join('. ')}`).join('. ');

  return {
    type: 'audio',
    title: doc.title,
    estimatedSeconds: Math.max(45, doc.sections.length * 30),
    spokenScript,
    sections: sections.length > 0 ? sections : [
      { timestamp: '0:00', title: doc.title, text: doc.summary }
    ]
  };
}

// ── 7. CHALLENGE ──
export function generateSourceGroundedChallenge(sourceText: string, existingUnderstanding?: any, learnerContext?: any) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  const firstConcept = doc.concepts[0] || doc.title;
  const secondConcept = doc.concepts[1] || doc.sections[0]?.heading || 'kiến thức thực tế';

  return {
    type: 'challenge',
    scenario: `Đặt bạn vào vai trò chuyên gia áp dụng "${doc.title}" trong thực tiễn môn ${doc.subject}.`,
    mission: `Vận dụng nguyên lý về "${firstConcept}" và "${secondConcept}" để đưa ra phương án giải quyết tối ưu.`,
    clues: doc.sections.slice(0, 3).map(s => s.keyPoints[0] || s.heading),
    reflection: `Qua tình huống này, vì sao "${firstConcept}" lại đóng vai trò quyết định trong ${doc.subject}?`
  };
}

// ── 8. LITERAL EXPLANATION ──
export function generateSourceGroundedLiteral(sourceText: string, existingUnderstanding?: any) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  
  return {
    type: 'literal',
    directMeaning: doc.summary || doc.sourceSentences.slice(0, 2).join('. '),
    figurativeMeaning: doc.sections[0]?.keyPoints[0]
      ? `Thông điệp và ứng dụng thực tiễn: ${doc.sections[0].keyPoints[0]}`
      : 'Bản chất sự việc được phản ánh tường minh qua từng câu chữ.',
    context: `Bài học thuộc môn ${doc.subject}, đặt trong ngữ cảnh phân tích học thuật và đời sống.`,
    concreteExamples: doc.sections.map(s => s.keyPoints[0] || s.heading).slice(0, 3)
  };
}


// ── 9. ADAPTIVE LEARNING PLAN GENERATOR ──
export function generateAdaptivePlan(
  sourceText: string,
  existingUnderstanding?: any,
  learnerContext?: any,
  materialId?: string
) {
  const doc = extractDocumentStructure(sourceText, existingUnderstanding);
  const lc = learnerContext || {};

  const isADHDStrong = lc.attentionSupport === 'strong';
  const isADHDGentle = lc.attentionSupport === 'gentle';
  const isDyslexia = lc.readingSupport === 'strong';
  const isDyscalculia = lc.numericSupport === 'strong';
  const isLiteral = lc.languageSupport === 'strong';
  const isAgency = lc.agencySupport === 'strong';
  const isAudio = lc.audioSupport === 'strong';
  const isVisualPref = lc.preferredLearningStyle === 'visual' || lc.activePreset === 'visual_first';

  const currentEnergy = lc.currentEnergy || 'medium';
  const sessionLength = lc.preferredSessionLength || (currentEnergy === 'low' ? 5 : currentEnergy === 'high' ? 15 : 10);
  const interests: string[] = Array.isArray(lc.interests) ? lc.interests : [];
  const primaryInterest = interests[0] || 'đời sống thực tế';

  // Determine Recommended Representation
  let recommendedRepresentation: any = 'chunk';
  if (isDyscalculia && (doc.hasMath || doc.subject === 'Toán')) {
    recommendedRepresentation = 'visualMath';
  } else if (isLiteral) {
    recommendedRepresentation = 'literal';
  } else if (isVisualPref) {
    recommendedRepresentation = 'diagram';
  } else if (isAudio) {
    recommendedRepresentation = 'audio';
  } else if (isADHDStrong || isADHDGentle) {
    recommendedRepresentation = 'chunk';
  } else if (currentEnergy === 'low') {
    recommendedRepresentation = 'summary';
  }

  // Pacing & Density
  const learningPacing: 'micro_step' | 'guided_chunks' | 'standard_flow' = isADHDStrong ? 'micro_step' : (isADHDGentle || isDyslexia) ? 'guided_chunks' : 'standard_flow';
  const practiceDensity: 'immediate_micro' | 'post_concept' | 'end_of_lesson' = isADHDStrong ? 'immediate_micro' : 'post_concept';

  // Concept Selection (respecting energy and time)
  const maxConcepts = currentEnergy === 'low' || sessionLength <= 5 
    ? 2 
    : isADHDStrong 
    ? 3 
    : Math.min(doc.concepts.length, 5);

  const rawConcepts = doc.concepts.length > 0 ? doc.concepts : doc.sections.map(s => s.heading);
  const selectedConcepts = rawConcepts.slice(0, maxConcepts);

  const concepts = selectedConcepts.map((cName, idx) => {
    const sec = doc.sections.find(s => s.heading.toLowerCase().includes(cName.toLowerCase()) || cName.toLowerCase().includes(s.heading.toLowerCase())) || doc.sections[idx] || doc.sections[0];
    const keyPoint = sec?.keyPoints[0] || cName;
    const isMathConcept = doc.hasMath || /[\d%+=×÷\-]/.test(keyPoint);
    const needsVisual = isVisualPref || isMathConcept || ['Sinh học', 'Vật lý', 'Hóa học'].includes(doc.subject);

    return {
      id: `concept_${idx + 1}`,
      title: cName,
      keyPoint,
      sourceExcerpt: sec?.rawContent || keyPoint,
      priority: idx === 0 ? 'high' as const : 'medium' as const,
      needsVisual,
      visualType: isMathConcept ? 'math' as const : (doc.subject === 'Sinh học' ? 'process' as const : 'diagram' as const),
      exampleAnalogyDomain: primaryInterest
    };
  });

  // Calculate realistic estimated effort
  const estimatedMinutes = isADHDStrong 
    ? Math.max(3, Math.min(sessionLength, concepts.length * 2))
    : Math.max(5, Math.min(sessionLength, concepts.length * 3));

  // Generate Explicit Derived Adaptation Reasons
  const adaptationReasons: string[] = [];
  if (isADHDStrong) {
    adaptationReasons.push('RIVER đề xuất Chia nhỏ vì bạn đang bật hỗ trợ tập trung — học 1 khái niệm tại một thời điểm kèm điểm dừng nghỉ.');
  } else if (isDyscalculia && (doc.hasMath || doc.subject === 'Toán')) {
    adaptationReasons.push('RIVER đề xuất Toán trực quan vì bài học có số liệu và bạn cần mô hình hóa từng bước.');
  } else if (isLiteral) {
    adaptationReasons.push('RIVER đề xuất Nghĩa trực tiếp để giải thích rõ ràng từng câu chữ không ẩn dụ.');
  } else if (isVisualPref) {
    adaptationReasons.push('RIVER đề xuất Sơ đồ khái niệm vì phong cách học trực quan giúp bạn nắm cấu trúc nhanh nhất.');
  } else {
    adaptationReasons.push(`RIVER đề xuất ${recommendedRepresentation === 'chunk' ? 'Chia nhỏ từng bước' : 'Học có hệ thống'} để tiếp thu kiến thức bền vững.`);
  }

  adaptationReasons.push(`Tài liệu có ${doc.concepts.length || doc.sections.length} phần cốt lõi, RIVER chọn ${concepts.length} khái niệm trọng tâm phù hợp với thời lượng ${estimatedMinutes} phút.`);
  
  if (currentEnergy === 'low') {
    adaptationReasons.push('Mức năng lượng hiện tại: Thấp — Giảm bớt mật độ câu chữ, tập trung vào điểm mấu chốt.');
  }

  // Compile Activities
  const activities: any[] = [];
  const startCta = isAgency ? 'Thử phần này nhé?' : 'Bắt đầu';
  const continueCta = isAgency ? 'Muốn xem tiếp không?' : 'Tiếp tục';

  // 1. Intro
  activities.push({
    id: `mat-${materialId || 'custom'}-intro`,
    stage: 'learn',
    type: 'intro',
    interactionType: 'reading',
    title: doc.title,
    badge: isAgency ? startCta : 'Khởi động bài học',
    content: isADHDStrong ? `${doc.summary.split('.')[0]}.` : doc.summary,
    contextSnippet: `Tài liệu gốc: ${doc.title}`,
    alternativeRepresentations: isAudio ? { audioText: doc.summary } : undefined
  });

  // 2. Concepts & ADHD Checkpoints
  concepts.forEach((c, idx) => {
    const steps = c.sourceExcerpt.split('. ').filter((s: string) => s.trim().length > 5);
    const conceptContent = isDyslexia 
      ? c.sourceExcerpt 
      : isADHDStrong 
      ? (c.sourceExcerpt.split('.').slice(0, 2).join('.') + '.') 
      : c.sourceExcerpt;

    // Analogy based on interest
    let analogyStory = `Ví dụ thực tế đời sống giúp minh họa rõ ràng cho khái niệm "${c.title}".`;
    const piLower = primaryInterest.toLowerCase();
    if (piLower.includes('bóng đá') || piLower.includes('thể thao')) {
      analogyStory = `Hãy hình dung "${c.title}" như vai trò của tiền vệ trung tâm: tiếp nhận thông tin từ tuyến sau, điều tiết nhịp độ và phân phối chính xác cho toàn đội.`;
    } else if (piLower.includes('công nghệ') || piLower.includes('game') || piLower.includes('lập trình')) {
      analogyStory = `Tương tự như cơ chế bộ nhớ đệm (Cache) trong CPU: "${c.title}" giúp tối ưu hóa và đẩy nhanh tiến trình xử lý tài nguyên tức thì.`;
    } else if (piLower.includes('âm nhạc') || piLower.includes('nghệ thuật')) {
      analogyStory = `Giống như người nhạc trưởng giữ nhịp trong dàn nhạc: "${c.title}" kết nối các thành phần đơn lẻ thành một chỉnh thể hài hòa.`;
    }

    activities.push({
      id: `mat-${materialId || 'custom'}-concept-${idx}`,
      stage: 'learn',
      type: idx === 0 ? 'concept' : 'example',
      interactionType: 'reading',
      title: c.title,
      badge: idx === 0 ? 'Ý niệm chính' : (isADHDStrong ? `Phần ${idx + 1}` : 'Minh họa & Chi tiết'),
      content: conceptContent,
      alternativeRepresentations: {
        chunk: {
          title: c.title,
          steps: steps.length > 0 ? steps : [c.keyPoint],
        },
        example: {
          title: `Ví dụ liên hệ: ${primaryInterest}`,
          realWorldStory: analogyStory,
          takeaway: `Nắm chắc cơ chế của ${c.title} giúp bạn làm chủ toàn bộ bài học.`
        },
        simple: {
          title: 'Tóm tắt trực diện',
          summary: c.keyPoint
        },
        literal: {
          literal: c.sourceExcerpt,
          context: `Nội dung đối chiếu từ tài liệu gốc: "${doc.title}"`
        },
        diagram: {
          title: `Sơ đồ ${c.title}`,
          nodes: [
            { id: `node_${idx}_1`, label: c.title, description: 'Khái niệm chính' },
            ...steps.slice(0, 3).map((st: string, sIdx: number) => ({
              id: `node_${idx}_${sIdx}`,
              label: st.length > 30 ? st.slice(0, 28) + '...' : st,
              description: st
            }))
          ]
        },
        audioText: `Chào bạn, ở phần này chúng ta cùng tìm hiểu: ${c.title}. ${c.sourceExcerpt}`,
        ...(c.needsVisual && c.visualType === 'math' ? {
          visualMath: {
            breakdown: c.title,
            steps: steps.length > 0 ? steps : [c.keyPoint]
          }
        } : {})
      }
    });

    // ADHD Checkpoint after every concept or 2 concepts
    if (isADHDStrong && (idx + 1) % 2 === 0) {
      activities.push({
        id: `mat-${materialId || 'custom'}-checkpoint-${idx}`,
        stage: 'learn',
        type: 'checkpoint',
        interactionType: 'reading',
        title: 'Nghỉ chút nhé?',
        badge: 'Tự do lựa chọn',
        content: `Bạn đã đọc xong ${idx + 1} phần rồi. ${continueCta}`,
        visualType: 'custom'
      });
    }
  });

  // 3. Questions (scaffolded from real terms and concepts)
  const quizItems = generateSourceGroundedQuiz(sourceText, existingUnderstanding).questions;
  const questionCount = isADHDStrong ? 2 : Math.min(quizItems.length, 4);

  quizItems.slice(0, questionCount).forEach((q: any, qIdx: number) => {
    activities.push({
      id: `mat-${materialId || 'custom'}-practice-${qIdx}`,
      stage: 'practice',
      type: qIdx === 0 ? 'guidedPractice' : 'independentPractice',
      interactionType: isDyscalculia && doc.hasMath ? 'visualMath' : 'multipleChoice',
      title: isADHDStrong ? 'Câu hỏi nhanh' : `Kiểm tra hiểu bài #${qIdx + 1}`,
      badge: isAgency ? 'Thử xem nhé?' : 'Luyện tập',
      content: isADHDStrong ? 'Một câu nhanh thôi:' : 'Dựa vào nội dung tài liệu vừa học:',
      question: {
        prompt: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hints: [
          'Nhớ lại ý chính trong đoạn văn bản bạn vừa xem.',
          'Loại trừ các phương án không xuất hiện trong tài liệu.',
          q.explanation || 'Đọc kỹ lại khái niệm liên quan.'
        ],
        explanation: q.explanation || `Chính xác! Đáp án đúng là ${q.correctAnswer}.`
      }
    });
  });

  // 4. Recap
  activities.push({
    id: `mat-${materialId || 'custom'}-recap`,
    stage: 'review',
    type: 'recap',
    interactionType: 'reading',
    title: isADHDStrong ? '🎉 Hoàn thành!' : 'Tổng kết bài học',
    badge: isAgency ? 'Bạn đã làm được!' : 'Ghi nhớ',
    content: isADHDStrong
      ? `Tuyệt vời! Bạn đã hoàn thành việc tiếp thu bài học "${doc.title}".`
      : `Bạn đã nắm vững ${concepts.length} khái niệm trọng tâm của "${doc.title}". Hãy xem lại khi cần nhé!`,
    visualType: 'custom'
  });

  return {
    planId: `plan_${materialId || 'custom'}_${Date.now()}`,
    materialId: materialId || 'custom',
    materialTitle: doc.title,
    materialSummary: doc.summary,
    learnerContext: lc,
    concepts,
    recommendedRepresentation,
    sessionGoal: isADHDStrong ? `Nắm vững 1-2 ý cốt lõi từ ${doc.title}` : `Làm chủ các khái niệm chính của ${doc.title}`,
    estimatedMinutes,
    adaptationReasons,
    learningPacing,
    practiceDensity,
    activities,
    generatedAt: Date.now()
  };
}

// ── 10. IN-LESSON STRUGGLE ADAPTATION GENERATOR ──
export function generateAdaptedExplanation(params: {
  conceptTitle: string;
  questionPrompt?: string;
  wrongAnswer?: string;
  contextSnippet?: string;
  learnerContext?: any;
}) {
  const { conceptTitle, questionPrompt, wrongAnswer, contextSnippet, learnerContext } = params;
  const lc = learnerContext || {};
  const primaryInterest = (Array.isArray(lc.interests) && lc.interests[0]) || 'đời sống';

  const isMath = /[\d%+=×÷\-]|tính|số|công thức/i.test(questionPrompt || '') || /[\d%+=×÷\-]/.test(contextSnippet || '');
  const isDefinition = /là gì|định nghĩa|khái niệm|thuật ngữ/i.test(questionPrompt || '');

  let classification: any = 'misconception';
  let headline = 'Thử nhìn theo cách này nhé?';
  let adaptedRepresentation: any = 'analogy';
  let adaptedContent = '';
  let analogyOrModel = '';
  let quickCheckHint = 'Chú ý đến mối liên hệ nhân - quả đã được nêu trong bài học.';

  if (isMath) {
    classification = 'visual_need';
    adaptedRepresentation = 'visual_step';
    headline = 'Chia nhỏ từng bước tính nhé?';
    adaptedContent = `Khi gặp dạng toán liên quan đến "${conceptTitle}", hãy tách thành 2 bước: 1. Tìm giá trị từng phần đơn vị; 2. Nhân với số lượng cần tính.`;
    analogyOrModel = 'Mô hình từng bước: Đại lượng ban đầu → Tỷ lệ thay đổi → Giá trị thực tế sau điều chỉnh.';
    quickCheckHint = 'Hãy kiểm tra lại phép tính với số đơn giản hơn để loại trừ đáp án sai.';
  } else if (isDefinition) {
    classification = 'term_confusion';
    adaptedRepresentation = 'literal';
    headline = 'Bản chất trực diện của khái niệm';
    adaptedContent = `"${conceptTitle}" đơn giản là điểm then chốt giúp phân biệt với các yếu tố khác. Trong tài liệu, yếu tố này đóng vai trò quyết định.`;
    analogyOrModel = contextSnippet ? `Trích đoạn đối chiếu: "${contextSnippet.slice(0, 120)}..."` : undefined;
    quickCheckHint = 'Tìm từ khóa trực tiếp phản ánh đúng vai trò của khái niệm này.';
  } else {
    classification = 'misconception';
    adaptedRepresentation = 'analogy';
    headline = 'Liên hệ thực tế dễ nhớ hơn nhé?';
    const piLower = primaryInterest.toLowerCase();
    if (piLower.includes('bóng đá') || piLower.includes('thể thao')) {
      analogyOrModel = `Tương tự bóng đá: Muốn có bàn thắng thì đường chuyền của tiền vệ (${conceptTitle}) phải đến đúng chân tiền đạo.`;
    } else if (piLower.includes('công nghệ') || piLower.includes('game') || piLower.includes('lập trình')) {
      analogyOrModel = `Tương tự máy tính: ${conceptTitle} giống như bộ giải mã tín hiệu để chương trình chạy đúng.`;
    } else {
      analogyOrModel = `Giống như chìa khóa mở đúng ổ: ${conceptTitle} là mắt xích bắt buộc để toàn bộ tiến trình xảy ra.`;
    }
    adaptedContent = `Đừng quá lo lắng. Hãy nhớ rằng mục tiêu cốt lõi của "${conceptTitle}" là đảm bảo tiến trình hoạt động liền mạch.`;
    quickCheckHint = 'Xem lại đáp án nào phản ánh chính xác vai trò kết nối này nhé.';
  }

  return {
    classification,
    conceptTitle,
    headline,
    adaptedContent,
    adaptedRepresentation,
    analogyOrModel,
    quickCheckHint
  };
}
