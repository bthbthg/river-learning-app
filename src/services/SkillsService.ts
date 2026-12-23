// RIVER Skills & Progress Service - Dynamic skill mastery calculation across all 4 subjects

export interface SkillItem {
  id: string;
  subject: 'Toán' | 'Ngữ văn' | 'Tiếng Anh' | 'Lập trình';
  title: string;
  category: string;
  description: string;
  percent: number;
  status: 'Chưa học' | 'Đang luyện' | 'Đã nắm khá vững' | 'Thành thạo';
  lessonId: string;
  totalActivities: number;
  completedActivities: number;
  lastPracticed?: number;
}

const SKILLS_STORAGE_KEY = 'river_skills_mastery_state';

const INITIAL_SKILLS: SkillItem[] = [
  // 1. TOÁN (MATH)
  {
    id: 'math-percent',
    subject: 'Toán',
    title: 'Phần trăm & Giảm giá',
    category: 'Toán ứng dụng',
    description: 'Tính toán chiết khấu, mẹo nhẩm 10% + 5%, chia tiền hóa đơn & cuốc xe',
    percent: 75,
    status: 'Đã nắm khá vững',
    lessonId: 'demo-math',
    totalActivities: 9,
    completedActivities: 7
  },
  {
    id: 'math-fractions',
    subject: 'Toán',
    title: 'Phân số & Chia phần',
    category: 'Đại số sơ cấp',
    description: 'Quy đồng mẫu số, so sánh phần chia bánh, diện tích ruộng & thu hoạch cá',
    percent: 60,
    status: 'Đang luyện',
    lessonId: 'math-fractions',
    totalActivities: 8,
    completedActivities: 5
  },
  {
    id: 'math-ratios',
    subject: 'Toán',
    title: 'Tỉ lệ thức & Quy tắc tam xuất',
    category: 'Toán ứng dụng',
    description: 'Tỉ lệ phối trộn phân bón N-P-K, pha chế đồ uống & tỷ lệ nông sản',
    percent: 68,
    status: 'Đã nắm khá vững',
    lessonId: 'math-ratios',
    totalActivities: 8,
    completedActivities: 5
  },
  {
    id: 'math-equations',
    subject: 'Toán',
    title: 'Phương trình bậc nhất đơn giản',
    category: 'Đại số',
    description: 'Cân bằng ngân sách, tính cước vận chuyển nông sản & bài toán tìm ẩn số X',
    percent: 45,
    status: 'Đang luyện',
    lessonId: 'math-equations',
    totalActivities: 8,
    completedActivities: 4
  },
  {
    id: 'math-geometry',
    subject: 'Toán',
    title: 'Hình học & Diện tích không gian',
    category: 'Hình học',
    description: 'Tính diện tích căn hộ, số gạch lát sàn & diện tích đất đồi hình thang',
    percent: 52,
    status: 'Đang luyện',
    lessonId: 'math-geometry',
    totalActivities: 8,
    completedActivities: 4
  },

  // 2. NGỮ VĂN (LITERATURE)
  {
    id: 'lit-motivation',
    subject: 'Ngữ văn',
    title: 'Động cơ & Tâm lý nhân vật',
    category: 'Đọc hiểu & Phân tích',
    description: 'Bóc tách hành động bán chó của Lão Hạc & sự thức tỉnh lương tri của Chí Phèo',
    percent: 82,
    status: 'Thành thạo',
    lessonId: 'demo-literature',
    totalActivities: 8,
    completedActivities: 7
  },
  {
    id: 'lit-theme',
    subject: 'Ngữ văn',
    title: 'Chủ đề & Tư tưởng tác phẩm',
    category: 'Cảm thụ văn học',
    description: 'Vẻ đẹp thầm lặng trong Lặng lẽ Sa Pa & tình đồng chí thời kháng chiến',
    percent: 70,
    status: 'Đã nắm khá vững',
    lessonId: 'lit-theme',
    totalActivities: 8,
    completedActivities: 6
  },
  {
    id: 'lit-context',
    subject: 'Ngữ văn',
    title: 'Bối cảnh lịch sử & Văn hóa',
    category: 'Văn học hiện thực',
    description: 'Cơn bão sưu thuế ngột ngạt trong Tắt Đèn & nạn đói 1945 trong Vợ Nhặt',
    percent: 65,
    status: 'Đã nắm khá vững',
    lessonId: 'lit-tatden',
    totalActivities: 8,
    completedActivities: 5
  },
  {
    id: 'lit-perspective',
    subject: 'Ngữ văn',
    title: 'Ngôi kể & Điểm nhìn nghệ thuật',
    category: 'Lý luận văn học',
    description: 'Khoảng cách giữa nghệ thuật và đời sống trong Chiếc Thuyền Ngoài Xa',
    percent: 58,
    status: 'Đang luyện',
    lessonId: 'lit-thuyen',
    totalActivities: 8,
    completedActivities: 5
  },
  {
    id: 'lit-evidence',
    subject: 'Ngữ văn',
    title: 'Dẫn chứng & Phân tích văn bản',
    category: 'Kỹ năng làm văn',
    description: 'Trích dẫn thơ và lập luận chặt chẽ trong Bài thơ về tiểu đội xe không kính',
    percent: 50,
    status: 'Đang luyện',
    lessonId: 'lit-evidence',
    totalActivities: 8,
    completedActivities: 4
  },

  // 3. TIẾNG ANH (ENGLISH)
  {
    id: 'eng-objects',
    subject: 'Tiếng Anh',
    title: 'Everyday Objects & Workspace',
    category: 'Vocabulary & Speaking',
    description: 'Desk, Lamp, Notebook, Backpack & câu miêu tả "There is a..."',
    percent: 85,
    status: 'Thành thạo',
    lessonId: 'demo-english',
    totalActivities: 8,
    completedActivities: 7
  },
  {
    id: 'eng-routines',
    subject: 'Tiếng Anh',
    title: 'Daily Routines & Focus Cycles',
    category: 'Fluency & Flow',
    description: 'Diễn đạt nhịp sinh hoạt: Focus session, Take a break, Unwind',
    percent: 72,
    status: 'Đã nắm khá vững',
    lessonId: 'eng-routines',
    totalActivities: 8,
    completedActivities: 6
  },
  {
    id: 'eng-people',
    subject: 'Tiếng Anh',
    title: 'Describing People & Qualities',
    category: 'Communication',
    description: 'Tính từ tích cực: Kind, Curious, Reliable, Energetic, Thoughtful',
    percent: 78,
    status: 'Đã nắm khá vững',
    lessonId: 'eng-people',
    totalActivities: 8,
    completedActivities: 6
  },
  {
    id: 'eng-places',
    subject: 'Tiếng Anh',
    title: 'Places in Town & Directions',
    category: 'Navigation & Travel',
    description: 'Library, Bookstore, Coffee shop & mẫu câu hỏi đường lịch sự',
    percent: 60,
    status: 'Đang luyện',
    lessonId: 'eng-places',
    totalActivities: 8,
    completedActivities: 5
  },
  {
    id: 'eng-conversation',
    subject: 'Tiếng Anh',
    title: 'Practical Daily Conversation',
    category: 'Roleplay & Dialogues',
    description: 'Gọi món tại quầy cafe "Could I have...", hỏi giá & cảm ơn',
    percent: 64,
    status: 'Đã nắm khá vững',
    lessonId: 'eng-conversation',
    totalActivities: 8,
    completedActivities: 5
  },

  // 4. LẬP TRÌNH (CODE)
  {
    id: 'code-sequence',
    subject: 'Lập trình',
    title: 'Trình tự thực thi lệnh (Sequence)',
    category: 'Tư duy máy tính',
    description: 'Thuật toán pha cà phê & chu trình khởi động robot không bị lỗi thứ tự',
    percent: 80,
    status: 'Thành thạo',
    lessonId: 'code-sequence',
    totalActivities: 8,
    completedActivities: 7
  },
  {
    id: 'code-variables',
    subject: 'Lập trình',
    title: 'Biến số & Kiểu dữ liệu (Variables)',
    category: 'Cơ bản',
    description: 'Chiếc hộp lưu trữ điểm số game, phép gán & cập nhật trạng thái',
    percent: 75,
    status: 'Đã nắm khá vững',
    lessonId: 'code-variables',
    totalActivities: 8,
    completedActivities: 6
  },
  {
    id: 'code-conditions',
    subject: 'Lập trình',
    title: 'Cấu trúc rẽ nhánh (IF / ELSE)',
    category: 'Logic điều khiển',
    description: 'Đèn giao thông thông minh & hệ thống tưới cây tự động kích hoạt bơm',
    percent: 70,
    status: 'Đã nắm khá vững',
    lessonId: 'demo-code',
    totalActivities: 8,
    completedActivities: 6
  },
  {
    id: 'code-loops',
    subject: 'Lập trình',
    title: 'Vòng lặp (FOR / WHILE Loops)',
    category: 'Tự động hóa',
    description: 'Robot hút bụi lau sàn cho đến khi pin yếu & tính tổng doanh thu',
    percent: 62,
    status: 'Đang luyện',
    lessonId: 'code-loops',
    totalActivities: 8,
    completedActivities: 5
  },
  {
    id: 'code-logic',
    subject: 'Lập trình',
    title: 'Toán tử Logic (AND, OR, NOT)',
    category: 'Tư duy thuật toán',
    description: 'Hệ thống khóa thông minh thẻ từ & kiểm tra đa điều kiện',
    percent: 55,
    status: 'Đang luyện',
    lessonId: 'code-logic',
    totalActivities: 8,
    completedActivities: 4
  }
];

class SkillsManager {
  private skills: SkillItem[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.load();
  }

  private load() {
    try {
      const data = localStorage.getItem(SKILLS_STORAGE_KEY);
      if (data) {
        this.skills = JSON.parse(data);
      } else {
        this.skills = [...INITIAL_SKILLS];
        this.persist();
      }
    } catch {
      this.skills = [...INITIAL_SKILLS];
    }
  }

  private persist() {
    try {
      localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(this.skills));
      this.notify();
    } catch (e) {
      console.warn('Error persisting skills:', e);
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  public getAll(): SkillItem[] {
    return [...this.skills];
  }

  public getBySubject(subject: string): SkillItem[] {
    if (subject.toLowerCase() === 'all') return this.skills;
    return this.skills.filter(s => s.subject.toLowerCase() === subject.toLowerCase());
  }

  public getOverallSubjectMastery(subject: string): number {
    const list = this.getBySubject(subject);
    if (list.length === 0) return 0;
    const sum = list.reduce((acc, curr) => acc + curr.percent, 0);
    return Math.round(sum / list.length);
  }

  public recordActivityCompletion(lessonId: string, subject: string, isCorrect: boolean) {
    const skill = this.skills.find(s => s.lessonId === lessonId || s.id === lessonId);
    if (skill) {
      const delta = isCorrect ? 4 : 1;
      skill.percent = Math.min(100, skill.percent + delta);
      skill.completedActivities = Math.min(skill.totalActivities, skill.completedActivities + 1);
      skill.lastPracticed = Date.now();

      if (skill.percent >= 80) skill.status = 'Thành thạo';
      else if (skill.percent >= 60) skill.status = 'Đã nắm khá vững';
      else skill.status = 'Đang luyện';

      this.persist();
    }
  }

  public recordLessonCompletion(lessonId: string, subject: string) {
    const skill = this.skills.find(s => s.lessonId === lessonId || s.id === lessonId);
    if (skill) {
      skill.percent = Math.min(100, skill.percent + 10);
      skill.completedActivities = skill.totalActivities;
      skill.lastPracticed = Date.now();
      if (skill.percent >= 80) skill.status = 'Thành thạo';
      else if (skill.percent >= 60) skill.status = 'Đã nắm khá vững';
      this.persist();
    }
  }
}

export const skillsService = new SkillsManager();
