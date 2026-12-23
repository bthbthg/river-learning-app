import { db } from '../lib/firebase';
import { collection, doc, setDoc, getDoc, getDocs, query, where, orderBy, limit, serverTimestamp } from 'firebase/firestore';
import { lessonEngine } from './LessonEngine';
import { DeepLesson } from '../types';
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
  generateAdaptivePlan
} from './DeterministicTransformer';
import { AdaptiveLearningPlan, LearnerContext } from '../types';

export interface MaterialUnderstanding {
  title: string;
  subject: string;
  summary: string;
  concepts: string[];
  keyTerms: { term: string; definition: string }[];
  sections: { heading: string; keyPoints: string[] }[];
  hasMath?: boolean;
}

export interface StoredMaterial {
  materialId: string;
  title: string;
  subject: string;
  sourceText: string;
  understanding?: MaterialUnderstanding;
  transformations?: Record<string, any>;
  createdAt: number;
  userId?: string;
}

export const SAMPLE_DOCUMENTS: StoredMaterial[] = [
  {
    materialId: 'sample-bio',
    subject: 'Sinh học',
    title: 'Bài 3 — Hệ tuần hoàn ở người',
    sourceText: `Hệ tuần hoàn là mạng lưới vận chuyển quan trọng nhất của cơ thể người, bao gồm tim, mạch máu và máu. 
Tim hoạt động như một máy bơm cơ học nhịp nhàng, liên tục co bóp để đẩy máu giàu oxy từ phổi đi nuôi khắp các mô và tế bào trong cơ thể, sau đó nhận máu nghèo oxy quay về.
Có 3 loại mạch máu chính:
1. Động mạch: Thành mạch dày, đàn hồi tốt, dẫn máu giàu oxy từ tim đi đến các cơ quan với áp lực cao.
2. Tĩnh mạch: Có van một chiều để đưa máu nghèo oxy và chứa CO2 từ cơ quan trở về tim.
3. Mao mạch: Mạng lưới mạch máu siêu nhỏ với thành chỉ gồm một lớp tế bào mỏng, là nơi diễn ra sự trao đổi chất và khí trực tiếp giữa máu và các tế bào cơ thể.`,
    createdAt: Date.now() - 86400000 * 2,
    understanding: {
      title: 'Bài 3 — Hệ tuần hoàn ở người',
      subject: 'Sinh học',
      summary: 'Hệ tuần hoàn gồm tim, mạch máu và máu, đảm nhận vai trò bơm và vận chuyển oxy cùng dưỡng chất đi nuôi tế bào toàn cơ thể.',
      concepts: ['Cơ chế bơm của tim', 'Phân loại và chức năng mạch máu', 'Trao đổi chất tại mao mạch'],
      keyTerms: [
        { term: 'Động mạch', definition: 'Thành dày đàn hồi, dẫn máu áp lực cao từ tim đi' },
        { term: 'Tĩnh mạch', definition: 'Có van 1 chiều dẫn máu nghèo oxy trở về tim' },
        { term: 'Mao mạch', definition: 'Mạch siêu nhỏ 1 lớp tế bào, nơi trao đổi chất' }
      ],
      sections: [
        { heading: '1. Khái quát & Tim', keyPoints: ['Tim co bóp như máy bơm liên tục', 'Đẩy máu giàu oxy đi nuôi cơ thể'] },
        { heading: '2. Hệ thống mạch máu', keyPoints: ['Động mạch áp lực cao', 'Tĩnh mạch có van 1 chiều', 'Mao mạch trao đổi chất'] }
      ],
      hasMath: false
    }
  },
  {
    materialId: 'sample-math',
    subject: 'Toán',
    title: 'Phần trăm trong thực tế đời sống',
    sourceText: `Phần trăm (%) là tỷ số biểu thị một phần trên 100 của một đại lượng nào đó.
Công thức tính giá trị phần trăm: Giá trị = Tổng số × (Tỷ lệ phần trăm / 100).
Ví dụ khi đi mua sắm:
Một chiếc balo giá gốc là 500,000đ đang có chương trình giảm giá 15%.
- Số tiền được giảm: 500,000 × (15 / 100) = 75,000đ.
- Số tiền bạn thực tế phải trả: 500,000 - 75,000 = 425,000đ.
Cách tính nhẩm nhanh 15%: Tính 10% (bỏ 1 số 0 ở cuối = 50,000đ), sau đó lấy một nửa của 10% là 5% (= 25,000đ), rồi cộng lại: 50,000 + 25,000 = 75,000đ.`,
    createdAt: Date.now() - 86400000,
    understanding: {
      title: 'Phần trăm trong thực tế đời sống',
      subject: 'Toán',
      summary: 'Phần trăm là tỷ lệ trên 100, ứng dụng phổ biến trong tính chiết khấu mua sắm và chia tỷ lệ thực tế.',
      concepts: ['Định nghĩa phần trăm', 'Công thức tính giảm giá', 'Phương pháp tính nhẩm 10% và 5%'],
      keyTerms: [
        { term: 'Tỷ lệ %', definition: 'Một phần trên 100 của tổng số' },
        { term: 'Giá chiết khấu', definition: 'Số tiền thực tế thanh toán sau khi trừ khuyến mãi' }
      ],
      sections: [
        { heading: '1. Bản chất phần trăm', keyPoints: ['Biểu thị phần trăm trên 100 đơn vị'] },
        { heading: '2. Ứng dụng thực tế & Tính nhẩm', keyPoints: ['Tính tiền giảm giá mua sắm', 'Tách 15% thành 10% + 5%'] }
      ],
      hasMath: true
    }
  },
  {
    materialId: 'sample-lit',
    subject: 'Ngữ văn',
    title: 'Phân tích nhân vật Lão Hạc (Nam Cao)',
    sourceText: `Truyện ngắn "Lão Hạc" của Nam Cao là tác phẩm hiện thực xuất sắc về số phận người nông dân nghèo trước Cách mạng tháng Tám.
Lão Hạc là một lão nông giàu lòng tự trọng, thương con sâu sắc và có lối sống thanh bạch. Dù lâm vào cảnh cùng quẫn, đau ốm triền miên và mất mùa, lão kiên quyết không bán đi mảnh vườn kỷ vật dành cho đứa con trai đi phu đồn điền cao su.
Hành động bán con chó Vàng – người bạn tri kỷ duy nhất – khiến lão đau đớn, ân hận xé lòng. Cuối cùng, để bảo toàn trọn vẹn mảnh vườn cho con và không muốn làm phiền hàng xóm láng giềng, Lão Hạc đã chọn cái chết đau đớn bằng bả chó. Cái chết ấy là minh chứng sáng ngời cho nhân cách cao đẹp và tình phụ tử thiêng liêng.`,
    createdAt: Date.now() - 86400000 * 3,
    understanding: {
      title: 'Phân tích nhân vật Lão Hạc (Nam Cao)',
      subject: 'Ngữ văn',
      summary: 'Tác phẩm khắc họa số phận bi thảm nhưng ngời sáng nhân cách cao đẹp và tình phụ tử sâu sắc của người nông dân Lão Hạc.',
      concepts: ['Tình cảnh bi đát của nông dân nghèo', 'Nhân cách cao thượng và lòng tự trọng', 'Tình phụ tử thiêng liêng'],
      keyTerms: [
        { term: 'Văn học hiện thực', definition: 'Phản ánh chân thực đời sống xã hội và số phận con người' },
        { term: 'Tha hóa & Tự trọng', definition: 'Giữ vững nhân phẩm bất chấp bần cùng hóa' }
      ],
      sections: [
        { heading: '1. Hoàn cảnh Lão Hạc', keyPoints: ['Nghèo khổ, già yếu, con trai đi phu xa', 'Chỉ còn mảnh vườn và con chó Vàng'] },
        { heading: '2. Quyết định bi tráng', keyPoints: ['Bán chó trong dằn vặt', 'Chọn cái chết để giữ vườn cho con'] }
      ],
      hasMath: false
    }
  }
];

const STORAGE_KEY_CURRENT = 'river_current_material';
const STORAGE_KEY_LIST = 'river_materials_list';
const STORAGE_KEY_PREFIX = 'river_material_';

const MOJIBAKE_PATTERN = /(?:\u00C3[\u0020-\u00BF\u0080-\u009F]|\u00C4[\u0080-\u00BF]|\u00E1\u00BB[\u0080-\u00BF]|\u00E1\u00BA[\u0080-\u00BF]|\u00E2\u20AC[\u0080-\u00BF]|\u00EF\u00BF\u00BD|\uFFFD)/;

export function isMojibake(str?: string | null): boolean {
  if (!str) return false;
  return MOJIBAKE_PATTERN.test(str);
}

export function sanitizeLocalStorage() {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('river_')) {
        const val = localStorage.getItem(key);
        if (val && MOJIBAKE_PATTERN.test(val)) {
          keysToRemove.push(key);
        }
      }
    }
    keysToRemove.forEach(k => {
      console.info(`[RIVER] Purged stale corrupted cache entry: ${k}`);
      localStorage.removeItem(k);
    });
  } catch {}
}

class MaterialService {
  private inMemoryCache: Map<string, StoredMaterial> = new Map();

  constructor() {
    sanitizeLocalStorage();
    SAMPLE_DOCUMENTS.forEach(doc => {
      this.inMemoryCache.set(doc.materialId, doc);
    });
  }

  public createMaterial(sourceText: string, title?: string, subject?: string, userId?: string): StoredMaterial {
    const cleanText = sourceText.trim();
    const isMath = /[\d%+=×÷\-]|toán|phần trăm|diện tích|công thức/i.test(cleanText);
    const isBio = /tim|máu|tế bào|sinh|tuần hoàn|cơ thể|hệ tuần hoàn/i.test(cleanText);
    const isLit = /nhân vật|văn học|tác giả|đoạn trích|lão hạc|bài thơ|ngữ văn/i.test(cleanText);

    const inferredSubject = subject || (isMath ? 'Toán' : isBio ? 'Sinh học' : isLit ? 'Ngữ văn' : 'Kiến thức chung');
    const firstLine = cleanText.split('\n')[0]?.trim() || 'Tài liệu học tập';
    const inferredTitle = title || (firstLine.length < 50 ? firstLine : firstLine.slice(0, 45) + '...');

    const materialId = `mat_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const material: StoredMaterial = {
      materialId,
      title: inferredTitle,
      subject: inferredSubject,
      sourceText: cleanText,
      createdAt: Date.now(),
      ...(userId ? { userId } : {})
    };

    this.saveMaterialLocally(material);
    return material;
  }

  public async saveMaterial(material: StoredMaterial): Promise<void> {
    this.saveMaterialLocally(material);

    // If user is authenticated, sync to Firestore
    if (material.userId) {
      try {
        const materialRef = doc(db, 'materials', material.materialId);
        await setDoc(materialRef, {
          materialId: material.materialId,
          userId: material.userId,
          title: material.title,
          subject: material.subject,
          sourceText: material.sourceText,
          understanding: material.understanding || null,
          transformations: material.transformations || null,
          createdAt: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.warn('Firestore material save warning:', err);
      }
    }
  }

  private saveMaterialLocally(material: StoredMaterial) {
    this.inMemoryCache.set(material.materialId, material);
    try {
      localStorage.setItem(`${STORAGE_KEY_PREFIX}${material.materialId}`, JSON.stringify(material));
      localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(material));

      const rawList = localStorage.getItem(STORAGE_KEY_LIST);
      const list: string[] = rawList ? JSON.parse(rawList) : [];
      if (!list.includes(material.materialId)) {
        list.unshift(material.materialId);
        localStorage.setItem(STORAGE_KEY_LIST, JSON.stringify(list.slice(0, 50)));
      }
    } catch (e) {
      console.warn('localStorage material save error:', e);
    }
  }

  public async getMaterial(materialId: string): Promise<StoredMaterial | null> {
    if (!materialId) return this.getCurrentMaterial();

    // 1. Check in-memory
    if (this.inMemoryCache.has(materialId)) {
      return this.inMemoryCache.get(materialId)!;
    }

    // 2. Check sample documents
    const sample = SAMPLE_DOCUMENTS.find(s => s.materialId === materialId || s.materialId === `sample-${materialId}` || materialId.includes(s.materialId));
    if (sample) {
      this.inMemoryCache.set(sample.materialId, sample);
      return sample;
    }

    // 3. Check localStorage
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY_PREFIX}${materialId}`);
      if (saved) {
        if (isMojibake(saved)) {
          localStorage.removeItem(`${STORAGE_KEY_PREFIX}${materialId}`);
        } else {
          const parsed = JSON.parse(saved);
          this.inMemoryCache.set(materialId, parsed);
          return parsed;
        }
      }
    } catch (e) {}

    // 4. Check Firestore
    try {
      const docRef = doc(db, 'materials', materialId);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        const data = snap.data() as StoredMaterial;
        this.inMemoryCache.set(materialId, data);
        return data;
      }
    } catch (e) {
      console.warn('Firestore material get error:', e);
    }

    return null;
  }

  public getCurrentMaterial(): StoredMaterial {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CURRENT);
      if (saved) {
        if (isMojibake(saved)) {
          localStorage.removeItem(STORAGE_KEY_CURRENT);
        } else {
          return JSON.parse(saved);
        }
      }
    } catch (e) {}

    return SAMPLE_DOCUMENTS[0];
  }

  public setCurrentMaterial(material: StoredMaterial) {
    this.inMemoryCache.set(material.materialId, material);
    try {
      localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(material));
    } catch (e) {}
  }

  public async getAllMaterials(userId?: string): Promise<StoredMaterial[]> {
    const results: StoredMaterial[] = [];
    const seenIds = new Set<string>();

    // 1. Add sample documents
    SAMPLE_DOCUMENTS.forEach(s => {
      results.push(s);
      seenIds.add(s.materialId);
    });

    // 2. Add local storage items
    try {
      const rawList = localStorage.getItem(STORAGE_KEY_LIST);
      if (rawList) {
        const ids: string[] = JSON.parse(rawList);
        for (const id of ids) {
          if (!seenIds.has(id)) {
            const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${id}`);
            if (raw) {
              if (isMojibake(raw)) {
                localStorage.removeItem(`${STORAGE_KEY_PREFIX}${id}`);
              } else {
                const parsed = JSON.parse(raw);
                results.push(parsed);
                seenIds.add(id);
              }
            }
          }
        }
      }
    } catch (e) {}

    // 3. Add Firestore documents if user is logged in
    if (userId) {
      try {
        const q = query(
          collection(db, 'materials'),
          where('userId', '==', userId),
          orderBy('createdAt', 'desc'),
          limit(20)
        );
        const snap = await getDocs(q);
        snap.forEach(docSnap => {
          if (!seenIds.has(docSnap.id)) {
            const data = docSnap.data() as StoredMaterial;
            data.materialId = docSnap.id;
            results.push(data);
            seenIds.add(docSnap.id);
            this.inMemoryCache.set(docSnap.id, data);
          }
        });
      } catch (e) {
        console.warn('Firestore get materials list warning:', e);
      }
    }

    return results;
  }

  // --- API Integrations ---
  public async understandMaterial(sourceText: string): Promise<MaterialUnderstanding> {
    if (!sourceText || !sourceText.trim()) {
      throw new Error('Văn bản nguồn không được để trống');
    }

    try {
      const res = await fetch('/api/material/understand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceText: sourceText.trim() })
      });

      if (res.ok) {
        return await res.json();
      }
    } catch {}

    // 100% source-grounded deterministic extraction
    const doc = extractDocumentStructure(sourceText);
    return {
      title: doc.title,
      subject: doc.subject,
      summary: doc.summary,
      concepts: doc.concepts,
      keyTerms: doc.keyTerms.map(kt => ({ term: kt.term, definition: kt.definition })),
      sections: doc.sections.map(s => ({ heading: s.heading, keyPoints: s.keyPoints })),
      hasMath: doc.mathFormulas.length > 0 || doc.subject === 'Toán'
    };
  }

  public async transformMaterial(params: {
    sourceText: string;
    transformType: string;
    preferences?: any;
    learnerContext?: {
      ageRange?: string;
      interests?: string[];
      attentionSupport?: string;
      readingSupport?: string;
      numericSupport?: string;
      languageSupport?: string;
      agencySupport?: string;
      audioSupport?: string;
      calmDensity?: boolean;
      activePreset?: string;
    };
  }): Promise<any> {
    try {
      const res = await fetch('/api/material/transform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });

      if (res.ok) {
        return await res.json();
      }
    } catch {}

    // 100% source-grounded deterministic fallback
    if (params.transformType === 'chunk') {
      return generateSourceGroundedChunks(params.sourceText, null, params.learnerContext);
    } else if (params.transformType === 'quiz') {
      return generateSourceGroundedQuiz(params.sourceText, null);
    } else if (params.transformType === 'literal') {
      return generateSourceGroundedLiteral(params.sourceText, null);
    } else if (params.transformType === 'visualMath') {
      return generateSourceGroundedVisualMath(params.sourceText, null);
    } else if (params.transformType === 'audio') {
      return generateSourceGroundedAudio(params.sourceText, null);
    } else if (params.transformType === 'challenge') {
      return generateSourceGroundedChallenge(params.sourceText, null, params.learnerContext);
    } else if (params.transformType === 'diagram') {
      const mm = generateSourceGroundedMindMap(params.sourceText, null, params.learnerContext);
      return {
        type: 'diagram',
        title: mm.root.label,
        root: mm.root.label,
        branches: mm.root.children.map(c => ({
          name: c.label,
          items: c.children.map(sub => sub.label)
        }))
      };
    } else {
      return generateSourceGroundedSummary(params.sourceText, null);
    }
  }

  public async generateMindMap(material: StoredMaterial, learnerContext?: any): Promise<any> {
    // Check cache first
    const cacheKey = `river_mindmap_${material.materialId}`;
    if (learnerContext) {
      // If ADHD, use a different cache key since structure differs
      const isADHD = learnerContext.attentionSupport === 'strong' || learnerContext.attentionSupport === 'gentle';
      if (!isADHD) {
        try {
          const cached = localStorage.getItem(cacheKey);
          if (cached) {
            if (isMojibake(cached)) {
              localStorage.removeItem(cacheKey);
            } else {
              const parsed = JSON.parse(cached);
              if (Date.now() - parsed.generatedAt < 7 * 24 * 60 * 60 * 1000) {
                return parsed;
              }
            }
          }
        } catch {}
      }
    }

    try {
      const res = await fetch('/api/material/mindmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceText: material.sourceText,
          materialId: material.materialId,
          understanding: material.understanding,
          learnerContext,
        })
      });

      if (res.ok) {
        const data = await res.json();
        try {
          localStorage.setItem(cacheKey, JSON.stringify(data));
        } catch {}
        return data;
      }
    } catch {}

    // 100% source-grounded deterministic mind map
    const fallbackMap = generateSourceGroundedMindMap(material.sourceText, material.understanding, learnerContext);
    fallbackMap.materialId = material.materialId;
    return fallbackMap;
  }

  public async askTutor(question: string, contextSnippet: string): Promise<string> {
    const res = await fetch('/api/tutor/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, contextSnippet })
    });

    if (!res.ok) {
      throw new Error('Gia sư AI tạm thời bận, vui lòng thử lại');
    }

    const data = await res.json();
    return data.answer;
  }


  public async getAdaptivePlan(material: StoredMaterial, learnerContext: LearnerContext): Promise<AdaptiveLearningPlan> {
    const profileSig = [
      learnerContext.attentionSupport || 'off',
      learnerContext.readingSupport || 'off',
      learnerContext.numericSupport || 'off',
      learnerContext.currentEnergy || 'med',
      (learnerContext.interests || []).join('-') || 'none'
    ].join('_');

    const cacheKey = `river_plan_${material.materialId}_${profileSig}`;

    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached && !isMojibake(cached)) {
        const parsed: AdaptiveLearningPlan = JSON.parse(cached);
        if (Date.now() - parsed.generatedAt < 24 * 60 * 60 * 1000) {
          return parsed;
        }
      }
    } catch {}

    try {
      const res = await fetch('/api/material/adaptive-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceText: material.sourceText,
          materialId: material.materialId,
          learnerContext,
          materialUnderstanding: material.understanding,
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data && data.plan) {
          try {
            localStorage.setItem(cacheKey, JSON.stringify(data.plan));
          } catch {}
          return data.plan;
        }
      }
    } catch (e) {
      console.warn('API adaptive plan warning, using deterministic plan:', e);
    }

    const fallbackPlan = generateAdaptivePlan(material.sourceText, material.understanding, learnerContext, material.materialId);
    try {
      localStorage.setItem(cacheKey, JSON.stringify(fallbackPlan));
    } catch {}
    return fallbackPlan;
  }

  public compileToLesson(material: StoredMaterial, transformType = 'chunk', supportProfile?: any): DeepLesson {
    const chunks = material.transformations?.chunk || (material.understanding?.sections || []).map((s, idx) => ({
      title: s.heading,
      content: s.keyPoints.join('. '),
      keyPoint: s.keyPoints[0] || s.heading
    }));

    const quizItems = material.transformations?.quiz || (material.understanding?.keyTerms || []).map((t, idx) => ({
      question: `Thuật ngữ nào mang ý nghĩa: "${t.definition}"?`,
      options: [t.term, 'Thuật ngữ tương phản', 'Khái niệm mở rộng', 'Không có trong bài'],
      answer: t.term,
      explanation: `${t.term}: ${t.definition}`
    }));

    return lessonEngine.compileMaterialToDeepLesson({
      materialId: material.materialId,
      title: material.title,
      subject: material.subject,
      summary: material.understanding?.summary || material.sourceText.slice(0, 150),
      chunks: chunks.length > 0 ? chunks.map((c: any) => ({
        title: c.title || 'Ý niệm cốt lõi',
        content: c.summary || c.content || c.keyPoint || '',
        keyPoint: c.keyPoint
      })) : [{
        title: 'Nội dung cốt lõi',
        content: material.sourceText,
        keyPoint: 'Khái niệm chính'
      }],
      quizItems: quizItems.length > 0 ? quizItems.map((q: any) => ({
        question: q.question,
        options: q.options || ['Đúng', 'Sai'],
        answer: q.correctAnswer || q.answer || q.options?.[0] || 'Đúng',
        explanation: q.explanation
      })) : [],
      supportProfile,
    });
  }
}

export const materialService = new MaterialService();

