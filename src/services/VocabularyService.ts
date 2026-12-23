// RIVER Vocabulary Service - Persistent vocabulary store and spaced review
export interface VocabularyItem {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  vietnameseMeaning: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase';
  exampleSentence: string;
  exampleTranslation: string;
  subject: string;
  topic: string;
  savedAt: number;
  mastered: boolean;
  reviewCount: number;
  audioUrl?: string;
}

const VOCAB_STORAGE_KEY = 'river_saved_vocabulary_list';

const INITIAL_SEEDED_VOCABULARY: VocabularyItem[] = [
  {
    id: 'vocab-desk',
    word: 'Desk',
    phonetic: '/desk/',
    meaning: 'A piece of furniture with a flat table-style work surface used in an office, school or for studying.',
    vietnameseMeaning: 'Bàn học / Bàn làm việc',
    partOfSpeech: 'noun',
    exampleSentence: 'There is a study lamp and a clean notebook on my desk.',
    exampleTranslation: 'Có một chiếc đèn học và một cuốn sổ tay sạch sẽ trên bàn tôi.',
    subject: 'Tiếng Anh',
    topic: 'Everyday Objects',
    savedAt: Date.now() - 86400000 * 3,
    mastered: true,
    reviewCount: 4
  },
  {
    id: 'vocab-lamp',
    phonetic: '/læmp/',
    word: 'Lamp',
    meaning: 'A device for giving light, especially one with a bulb or shade.',
    vietnameseMeaning: 'Đèn bàn chiếu sáng',
    partOfSpeech: 'noun',
    exampleSentence: 'The warm light from the lamp helps me focus at night.',
    exampleTranslation: 'Ánh sáng ấm từ chiếc đèn giúp tôi tập trung vào ban đêm.',
    subject: 'Tiếng Anh',
    topic: 'Everyday Objects',
    savedAt: Date.now() - 86400000 * 2,
    mastered: true,
    reviewCount: 3
  },
  {
    id: 'vocab-notebook',
    word: 'Notebook',
    phonetic: '/ˈnəʊtbʊk/',
    meaning: 'A book of blank or ruled pages for writing notes.',
    vietnameseMeaning: 'Sổ tay / Vở ghi chép',
    partOfSpeech: 'noun',
    exampleSentence: 'I write my daily plans and creative ideas in my notebook.',
    exampleTranslation: 'Tôi viết kế hoạch hàng ngày và ý tưởng sáng tạo vào sổ tay.',
    subject: 'Tiếng Anh',
    topic: 'Everyday Objects',
    savedAt: Date.now() - 86400000 * 2,
    mastered: false,
    reviewCount: 2
  },
  {
    id: 'vocab-reliable',
    word: 'Reliable',
    phonetic: '/rɪˈlaɪ.ə.bəl/',
    meaning: 'Consistently good in quality or performance; able to be trusted.',
    vietnameseMeaning: 'Đáng tin cậy / Có trách nhiệm',
    partOfSpeech: 'adjective',
    exampleSentence: 'Minh is a reliable friend who always keeps his promises.',
    exampleTranslation: 'Minh là một người bạn đáng tin cậy luôn giữ đúng lời hứa.',
    subject: 'Tiếng Anh',
    topic: 'Describing People',
    savedAt: Date.now() - 86400000,
    mastered: false,
    reviewCount: 1
  },
  {
    id: 'vocab-curious',
    word: 'Curious',
    phonetic: '/ˈkjʊə.ri.əs/',
    meaning: 'Eager to know or learn something new.',
    vietnameseMeaning: 'Ham học hỏi / Tò mò khám phá',
    partOfSpeech: 'adjective',
    exampleSentence: 'A curious mind is the best tool for continuous learning.',
    exampleTranslation: 'Một tâm trí ham học hỏi là công cụ tốt nhất để không ngừng tiến bộ.',
    subject: 'Tiếng Anh',
    topic: 'Describing People',
    savedAt: Date.now() - 86400000,
    mastered: true,
    reviewCount: 3
  },
  {
    id: 'vocab-unwind',
    word: 'Unwind',
    phonetic: '/ʌnˈwaɪnd/',
    meaning: 'To relax and stop worrying after a period of hard work.',
    vietnameseMeaning: 'Thư giãn / Thả lỏng sau giờ học',
    partOfSpeech: 'verb',
    exampleSentence: 'I love listening to gentle stream sounds to unwind in the evening.',
    exampleTranslation: 'Tôi thích nghe tiếng suối êm dịu để thư giãn vào buổi tối.',
    subject: 'Tiếng Anh',
    topic: 'Daily Routines',
    savedAt: Date.now() - 3600000 * 5,
    mastered: false,
    reviewCount: 1
  }
];

class VocabularyStore {
  private words: VocabularyItem[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.load();
  }

  private load() {
    try {
      const data = localStorage.getItem(VOCAB_STORAGE_KEY);
      if (data) {
        this.words = JSON.parse(data);
      } else {
        this.words = [...INITIAL_SEEDED_VOCABULARY];
        this.persist();
      }
    } catch (e) {
      console.warn('Error loading vocabulary:', e);
      this.words = [...INITIAL_SEEDED_VOCABULARY];
    }
  }

  private persist() {
    try {
      localStorage.setItem(VOCAB_STORAGE_KEY, JSON.stringify(this.words));
      this.notify();
    } catch (e) {
      console.warn('Error saving vocabulary:', e);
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

  public getAll(): VocabularyItem[] {
    return [...this.words];
  }

  public getByTopic(topic: string): VocabularyItem[] {
    return this.words.filter(w => w.topic.toLowerCase() === topic.toLowerCase());
  }

  public isSaved(word: string): boolean {
    return this.words.some(w => w.word.toLowerCase() === word.toLowerCase());
  }

  public saveWord(item: Omit<VocabularyItem, 'id' | 'savedAt' | 'reviewCount' | 'mastered'> & { id?: string }): VocabularyItem {
    const existingIndex = this.words.findIndex(w => w.word.toLowerCase() === item.word.toLowerCase());
    if (existingIndex >= 0) {
      const updated = {
        ...this.words[existingIndex],
        ...item,
        reviewCount: this.words[existingIndex].reviewCount + 1
      };
      this.words[existingIndex] = updated;
      this.persist();
      return updated;
    }

    const newItem: VocabularyItem = {
      ...item,
      id: item.id || `vocab-${item.word.toLowerCase().replace(/\s+/g, '-')}`,
      savedAt: Date.now(),
      mastered: false,
      reviewCount: 1
    };

    this.words.unshift(newItem);
    this.persist();
    return newItem;
  }

  public toggleMastered(id: string): boolean {
    const item = this.words.find(w => w.id === id);
    if (item) {
      item.mastered = !item.mastered;
      this.persist();
      return item.mastered;
    }
    return false;
  }

  public removeWord(id: string) {
    this.words = this.words.filter(w => w.id !== id);
    this.persist();
  }

  public incrementReview(id: string) {
    const item = this.words.find(w => w.id === id);
    if (item) {
      item.reviewCount += 1;
      this.persist();
    }
  }
}

export const vocabularyService = new VocabularyStore();
