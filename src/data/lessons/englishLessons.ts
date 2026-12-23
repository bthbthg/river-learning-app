import { DeepLesson } from '../../types';

export const ENGLISH_LESSONS: Record<string, DeepLesson> = {
  // 1. EVERYDAY OBJECTS & WORKSPACE
  'demo-english': {
    lessonId: 'demo-english',
    subject: 'Tiếng Anh',
    themeId: 'eng-objects',
    title: 'Everyday Objects & Workspace Essentials',
    objective: 'Nắm vững từ vựng đồ vật bàn học & góc làm việc, phát âm chuẩn IPA và mẫu câu miêu tả "There is a / There are..."',
    estimatedMinutes: 12,
    tags: ['Vocabulary', 'Everyday Objects', 'Workspace', 'Speaking', 'IPA'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Từ vựng trọng tâm: Desk (/desk/), Lamp (/læmp/), Notebook (/ˈnəʊtbʊk/), Headphones (/ˈhedfəʊnz/).',
      'Cấu trúc miêu tả không gian: "There is a + danh từ số ít" / "There are + danh từ số nhiều".',
      'Luyện phát âm đuôi chuẩn: /sk/ trong desk, /mp/ trong lamp để nói tự nhiên và tự tin.'
    ],
    activities: [
      {
        id: 'eng-o-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Step 1: Recognition & Audio Listening (Nhận diện đồ vật)',
        badge: 'Recognition',
        content: 'Welcome to your English focus session! Let us explore essential workspace objects:\n\n1. Desk (/desk/): Bàn học / Bàn làm việc\n2. Lamp (/læmp/): Đèn bàn chiếu sáng\n3. Notebook (/ˈnəʊtbʊk/): Sổ tay ghi chép\n4. Headphones (/ˈhedfəʊnz/): Tai nghe chống ồn\n5. Backpack (/ˈbækpæk/): Ba lô học tập',
        contextSnippet: 'Topic: Study desk & Workspace items',
        visualType: 'english'
      },
      {
        id: 'eng-o-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Step 2: Pronunciation & Sound Recognition (Phát âm chuẩn)',
        badge: 'Pronunciation',
        content: 'Listen to the final consonant cluster in the word "Desk" (/desk/). The /sk/ sound at the end is crisp and distinct.',
        question: {
          prompt: 'Which word contains the ending consonant sound /sk/ similar to "Desk"?',
          options: ['Task (Nhiệm vụ)', 'Test (Bài thi)', 'Text (Văn bản)', 'Deck (Boong tàu)'],
          correctAnswer: 'Task (Nhiệm vụ)',
          hints: ['Listen to the ending /sk/', 'Desk -> Task -> Ask', 'They all end in /sk/', 'Answer is Task'],
          explanation: 'Excellent! "Desk", "Task", and "Ask" all share the ending sound cluster /sk/.'
        }
      },
      {
        id: 'eng-o-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'matching',
        title: 'Step 3: Meaning & Vietnamese Collocations (Ghép nghĩa)',
        badge: 'Meaning',
        content: 'Match each English workspace item with its exact Vietnamese meaning and function:',
        question: {
          prompt: 'Match the English vocabulary on the left with the Vietnamese translation on the right:',
          pairs: [
            { left: 'Desk (/desk/)', right: 'Bàn học / Bàn làm việc' },
            { left: 'Lamp (/læmp/)', right: 'Đèn bàn chiếu sáng' },
            { left: 'Notebook (/ˈnəʊtbʊk/)', right: 'Sổ tay ghi chép ý tưởng' },
            { left: 'Headphones (/ˈhedfəʊnz/)', right: 'Tai nghe tập trung làm việc' }
          ],
          correctAnswer: 'matched',
          hints: ['Desk là bàn', 'Lamp là đèn', 'Notebook là sổ', 'Headphones là tai nghe'],
          explanation: 'Great job! All workspace terms are correctly matched and saved to your vocabulary bank.'
        }
      },
      {
        id: 'eng-o-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'fillBlank',
        title: 'Step 4: Context Usage: "There is / There are" (Ngữ cảnh)',
        badge: 'Context',
        content: 'To describe what is on your table, we use "There is a..." for singular objects and "There are..." for plural objects.',
        question: {
          prompt: 'Complete the sentence describing a cozy study desk:',
          blankSentence: 'There is a modern study [[answer]] on the table providing warm light.',
          optionsBank: ['lamp', 'desk', 'backpack', 'headphones'],
          correctAnswer: 'lamp',
          hints: ['It provides warm light for studying', 'The word starts with L', 'Answer is lamp'],
          explanation: 'Perfect! "There is a modern study lamp on the table providing warm light."'
        }
      },
      {
        id: 'eng-o-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'ordering',
        title: 'Step 5: Production: Sentence Building (Tạo lập câu)',
        badge: 'Production',
        content: 'Arrange the scrambled words into a natural, grammatically correct English sentence:',
        question: {
          prompt: 'Order the words to form a complete description:',
          items: [
            { id: 'en-s1', text: '1. I always keep', correctOrder: 1 },
            { id: 'en-s2', text: '2. my notebook and pen', correctOrder: 2 },
            { id: 'en-s3', text: '3. on the tidy desk', correctOrder: 3 },
            { id: 'en-s4', text: '4. before studying.', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Subject + Verb: I always keep...', 'Object: my notebook and pen...', 'Place: on the tidy desk...', 'Time: before studying.'],
          explanation: 'Awesome! "I always keep my notebook and pen on the tidy desk before studying."'
        }
      },
      {
        id: 'eng-o-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Step 6: Practical Communication: Describing your room',
        badge: 'Conversation',
        content: 'Your study partner asks: "What do you usually put in your backpack for a productive day at the library?"',
        question: {
          prompt: 'Choose the most natural and complete response:',
          options: [
            'I bring my laptop, a notebook, my headphones, and a water bottle.',
            'Yes, I have a big backpack on the floor.',
            'No, there is no lamp in my bag.',
            'The library is open from 8 AM.'
          ],
          correctAnswer: 'I bring my laptop, a notebook, my headphones, and a water bottle.',
          hints: ['List your daily study essentials naturally', 'Answer is: I bring my laptop, a notebook, my headphones...'],
          explanation: 'Spot on! This response directly and fluently answers what you carry in your backpack.'
        }
      },
      {
        id: 'eng-o-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Step 7: Recall & Spaced Review (Hồi tưởng nhanh)',
        badge: 'Recall',
        content: 'Fill in the blank to solidify your active memory:',
        question: {
          prompt: 'Complete the sentence from memory:',
          blankSentence: 'Put on your [[answer]] to block out background noise and focus on your lesson.',
          optionsBank: ['headphones', 'desk', 'lamp', 'notebook'],
          correctAnswer: 'headphones',
          hints: ['Audio equipment worn on your ears', 'Starts with head...', 'Answer is headphones'],
          explanation: 'Brilliant! "Put on your headphones to block out background noise."'
        }
      },
      {
        id: 'eng-o-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Step 8: Lesson Recap & Saved Vocabulary',
        badge: 'Mastery',
        content: 'Congratulations! You have mastered Workspace Vocabulary:\n• Desk, Lamp, Notebook, Headphones, Backpack.\n• Accurate pronunciation of ending consonant clusters.\n• Natural sentence patterns with "There is / There are".\n\nAll 5 words have been saved to your persistent RIVER Vocabulary Bank for spaced review!',
        visualType: 'english'
      }
    ]
  },

  // 2. DAILY ROUTINES & FOCUS CYCLES
  'eng-routines': {
    lessonId: 'eng-routines',
    subject: 'Tiếng Anh',
    themeId: 'eng-routines',
    title: 'Daily Routines & Productive Focus Cycles',
    objective: 'Diễn đạt nhịp sinh hoạt hàng ngày, lịch trình học tập và thói quen tích cực bằng thì Hiện tại đơn (Present Simple)',
    estimatedMinutes: 12,
    tags: ['Daily Routines', 'Habits', 'Present Simple', 'Time', 'Speaking'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Các cụm từ trọng tâm: Wake up early, Focus session, Take a short break, Review notes, Unwind at night.',
      'Sử dụng thì Hiện tại đơn để nói về thói quen lặp đi lặp lại: "I usually...", "Every morning I...".',
      'Từ nối chỉ thời gian: First, Then, After that, Finally giúp bài nói mạch lạc.'
    ],
    activities: [
      {
        id: 'eng-r-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Step 1: Key Daily Routine Phrases (Cụm từ thói quen)',
        badge: 'Recognition',
        content: 'Discover natural English collocations for your daily routine:\n\n• Wake up early (/weɪk ʌp ˈɜː.li/): Thức dậy sớm\n• Focus session (/ˈfəʊ.kəs ˈseʃ.ən/): Phiên học tập trung\n• Take a break (/teɪk ə breɪk/): Nghỉ giải lao ngắn\n• Review notes (/rɪˈvjuː nəʊts/): Xem lại bài vở\n• Unwind (/ʌnˈwaɪnd/): Thư giãn, thả lỏng buổi tối',
        contextSnippet: 'Topic: Morning to Evening Routines',
        visualType: 'english'
      },
      {
        id: 'eng-r-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Step 2: Pronunciation & Word Stress (Trọng âm từ)',
        badge: 'Pronunciation',
        content: 'In the compound noun "Focus session", where is the primary stress located?',
        question: {
          prompt: 'Where is the main stress in the word "Focus" (/ˈfəʊ.kəs/)?',
          options: ['On the FIRST syllable (FO-cus)', 'On the second syllable (fo-CUS)', 'Equal stress on both', 'No stress'],
          correctAnswer: 'On the FIRST syllable (FO-cus)',
          hints: ['Most 2-syllable nouns stress the first syllable', 'FO-cus', 'Answer is On the FIRST syllable'],
          explanation: 'Correct! "FO-cus" stresses the first syllable.'
        }
      },
      {
        id: 'eng-r-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'ordering',
        title: 'Step 3: Chronological Order of a Study Day (Trình tự thời gian)',
        badge: 'Sequencing',
        content: 'Order a balanced, healthy daily schedule from morning to evening:',
        question: {
          prompt: 'Arrange the daily routine in chronological sequence:',
          items: [
            { id: 'dr-1', text: '1. Wake up early and enjoy a fresh morning stretch', correctOrder: 1 },
            { id: 'dr-2', text: '2. Start a 25-minute deep focus session on RIVER', correctOrder: 2 },
            { id: 'dr-3', text: '3. Take a 5-minute break to drink water and rest your eyes', correctOrder: 3 },
            { id: 'dr-4', text: '4. Review daily notes and unwind with ambient stream sounds', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Wake up -> Focus -> Break -> Review & Unwind'],
          explanation: 'Excellent! This is the ideal Pomodoro learning flow.'
        }
      },
      {
        id: 'eng-r-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'fillBlank',
        title: 'Step 4: Present Simple for Habits (Thì hiện tại đơn)',
        badge: 'Grammar in Context',
        content: 'Complete the sentence expressing a daily habit with the adverb of frequency "usually":',
        question: {
          prompt: 'Fill in the blank:',
          blankSentence: 'After two intense study cycles, I always take a short [[answer]] to refresh my mind.',
          optionsBank: ['break', 'session', 'notes', 'early'],
          correctAnswer: 'break',
          hints: ['Collocation: take a short...', 'Meaning: nghỉ ngơi ngắn', 'Answer is break'],
          explanation: 'Spot on! "take a short break" is the most natural English idiom.'
        }
      },
      {
        id: 'eng-r-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Step 5: Meaning & Nuance of "Unwind"',
        badge: 'Vocabulary Nuance',
        content: 'The verb "Unwind" (/ʌnˈwaɪnd/) means more than just sleeping. What is the true essence of unwinding?',
        question: {
          prompt: 'What does "unwind in the evening" specifically describe?',
          options: [
            'Releasing stress and calming your mind through relaxing activities after a long day',
            'Staying up late playing loud video games',
            'Waking up before sunrise',
            'Studying without any rest'
          ],
          correctAnswer: 'Releasing stress and calming your mind through relaxing activities after a long day',
          hints: ['To unwind is like releasing a tight clockwork spring', 'Thư giãn, xả hơi sau giờ làm'],
          explanation: 'Awesome! Unwinding is intentional rest for your mental well-being.'
        }
      },
      {
        id: 'eng-r-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Step 6: Practical Dialogue: Sharing your routine',
        badge: 'Speaking Roleplay',
        content: 'A friend asks: "How do you avoid burnout when studying difficult subjects?"',
        question: {
          prompt: 'Select the most natural English response:',
          options: [
            'I break my study time into small focus sessions and review my notes consistently.',
            'Yes, I woke up yesterday morning at 6 AM.',
            'No, my headphones are on the desk.',
            'I do not like coffee in the morning.'
          ],
          correctAnswer: 'I break my study time into small focus sessions and review my notes consistently.',
          hints: ['Talk about breaking time into focus sessions and reviewing notes', 'Natural fluent reply'],
          explanation: 'Perfect! This showcases clear fluency and practical routine habits.'
        }
      },
      {
        id: 'eng-r-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'matching',
        title: 'Step 7: Vocabulary Pair Recall',
        badge: 'Recall',
        content: 'Match the English verb phrases with their everyday definitions:',
        question: {
          prompt: 'Match the phrases:',
          pairs: [
            { left: 'Wake up early', right: 'Start the day before 6:30 AM' },
            { left: 'Focus session', right: 'Dedicated uninterrupted study block' },
            { left: 'Take a break', right: 'Step away from screen to recharge' },
            { left: 'Unwind', right: 'Listen to music or read to relax' }
          ],
          correctAnswer: 'matched',
          hints: ['Wake up -> early start', 'Focus session -> study block', 'Take a break -> recharge', 'Unwind -> relax'],
          explanation: 'Great job! You have fully memorized these daily routine collocations.'
        }
      },
      {
        id: 'eng-r-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Step 8: Lesson Recap & Saved Vocabulary',
        badge: 'Mastery',
        content: 'You completed Daily Routines & Focus Cycles!\n• Wake up early, Focus session, Take a break, Review notes, Unwind.\n• Natural time transitions: First, Then, After that, Finally.\n\nAll phrases are saved to your Vocabulary Bank for everyday spoken fluency.',
        visualType: 'english'
      }
    ]
  },

  // 3. DESCRIBING PEOPLE & PERSONAL QUALITIES
  'eng-people': {
    lessonId: 'eng-people',
    subject: 'Tiếng Anh',
    themeId: 'eng-people',
    title: 'Describing People: Personality Traits & Qualities',
    objective: 'Miêu tả tính cách, phẩm chất tích cực của bạn bè, đồng nghiệp và người thân bằng các tính từ tiếng Anh tinh tế',
    estimatedMinutes: 12,
    tags: ['Describing People', 'Personality', 'Adjectives', 'Speaking', 'Fluency'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Các tính từ chỉ phẩm chất: Kind, Curious, Reliable, Energetic, Thoughtful, Patient.',
      'Cấu trúc miêu tả tính cách: "He is always reliable when...", "She has a curious mind for...".',
      'Đưa ra dẫn chứng thực tế minh họa cho tính từ để bài nói thuyết phục hơn.'
    ],
    activities: [
      {
        id: 'eng-p-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Step 1: Core Personality Adjectives (Tính từ tính cách)',
        badge: 'Recognition',
        content: 'Learn 5 high-impact adjectives to describe character and mindset:\n\n1. Reliable (/rɪˈlaɪ.ə.bəl/): Đáng tin cậy, có trách nhiệm\n2. Curious (/ˈkjʊə.ri.əs/): Ham học hỏi, tò mò khám phá\n3. Thoughtful (/ˈθɔːt.fəl/): Chu đáo, sâu sắc, biết nghĩ cho người khác\n4. Energetic (/ˌen.əˈdʒet.ɪk/): Tràn đầy năng lượng, nhiệt huyết\n5. Patient (/ˈpeɪ.ʃənt/): Kiên nhẫn, điềm đạm',
        contextSnippet: 'Topic: Positive Character Strengths',
        visualType: 'english'
      },
      {
        id: 'eng-p-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Step 2: Pronunciation & Stress in "Reliable"',
        badge: 'Pronunciation',
        content: 'Pay attention to the word "Reliable" (/rɪˈlaɪ.ə.bəl/). The stress falls on the second syllable "li" (/laɪ/).',
        question: {
          prompt: 'Which syllable receives the primary stress in "Reliable"?',
          options: ['The SECOND syllable (re-LI-able)', 'The first syllable (RE-liable)', 'The third syllable (reli-A-ble)', 'The last syllable'],
          correctAnswer: 'The SECOND syllable (re-LI-able)',
          hints: ['re-LI-able', 'The sound /laɪ/ is stressed', 'Answer is The SECOND syllable'],
          explanation: 'Exact! re-LI-a-ble stresses the second syllable.'
        }
      },
      {
        id: 'eng-p-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'matching',
        title: 'Step 3: Trait to Behavior Matching (Ghép tính cách & hành vi)',
        badge: 'Real Context',
        content: 'Match the personality trait on the left with the real-life action on the right:',
        question: {
          prompt: 'Match each quality with its real-world behavior:',
          pairs: [
            { left: 'Reliable', right: 'Always turns in work on time and keeps promises' },
            { left: 'Curious', right: 'Eagerly asks thoughtful questions to learn new things' },
            { left: 'Thoughtful', right: 'Brings tea to a stressed classmate without being asked' },
            { left: 'Patient', right: 'Calmly explains difficult steps without getting angry' }
          ],
          correctAnswer: 'matched',
          hints: ['Reliable keeps promises', 'Curious asks questions', 'Thoughtful cares for others', 'Patient stays calm'],
          explanation: 'Brilliant! Matching traits to specific actions makes your English descriptions rich and credible.'
        }
      },
      {
        id: 'eng-p-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'fillBlank',
        title: 'Step 4: Sentence Building with "Curious"',
        badge: 'Grammar in Context',
        content: 'Complete the praise for an enthusiastic student:',
        question: {
          prompt: 'Fill in the blank with the appropriate adjective:',
          blankSentence: 'Minh has a [[answer]] mind; he loves exploring how science and math work in daily life.',
          optionsBank: ['curious', 'lamp', 'desk', 'break'],
          correctAnswer: 'curious',
          hints: ['Eager to know and learn', 'Tò mò, ham khám phá', 'Answer is curious'],
          explanation: 'Perfect! "Minh has a curious mind; he loves exploring..."'
        }
      },
      {
        id: 'eng-p-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'ordering',
        title: 'Step 5: Form a Meaningful Compliment (Sắp xếp lời khen)',
        badge: 'Production',
        content: 'Arrange the words to create a heartfelt tribute to a great friend:',
        question: {
          prompt: 'Order the words into a fluent compliment:',
          items: [
            { id: 'en-c1', text: '1. She is not only reliable', correctOrder: 1 },
            { id: 'en-c2', text: '2. but also incredibly thoughtful', correctOrder: 2 },
            { id: 'en-c3', text: '3. whenever our team', correctOrder: 3 },
            { id: 'en-c4', text: '4. faces difficult challenges.', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Structure: Not only A but also B', 'She is not only reliable... but also incredibly thoughtful...'],
          explanation: 'Awesome! "She is not only reliable but also incredibly thoughtful whenever our team faces difficult challenges."'
        }
      },
      {
        id: 'eng-p-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Step 6: Roleplay: Describing your mentor',
        badge: 'Fluency',
        content: 'In a job or scholarship interview, you are asked: "Tell us about a person who inspired you the most."',
        question: {
          prompt: 'Which answer showcases the richest vocabulary and structured reasoning?',
          options: [
            'My high school teacher was exceptionally patient and encouraged my curious spirit every day.',
            'He is a man. He has two eyes and black hair.',
            'I like my desk and headphones.',
            'Tomorrow is Saturday.'
          ],
          correctAnswer: 'My high school teacher was exceptionally patient and encouraged my curious spirit every day.',
          hints: ['Highlights "exceptionally patient" and "curious spirit"', 'Clear and professional'],
          explanation: 'Outstanding! This showcases precise, positive adjectives in an authentic setting.'
        }
      },
      {
        id: 'eng-p-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Step 7: Memory Check for "Reliable"',
        badge: 'Recall',
        content: 'Test your retention from memory:',
        question: {
          prompt: 'Fill in the blank:',
          blankSentence: 'A [[answer]] partner always shows up on time and delivers high-quality work.',
          optionsBank: ['reliable', 'unwind', 'routine', 'headphones'],
          correctAnswer: 'reliable',
          hints: ['Someone you can trust and depend upon', 'Starts with re...', 'Answer is reliable'],
          explanation: 'Spot on! "A reliable partner always shows up on time."'
        }
      },
      {
        id: 'eng-p-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Step 8: Lesson Recap & Saved Vocabulary',
        badge: 'Mastery',
        content: 'You have mastered Describing People:\n• Reliable, Curious, Thoughtful, Energetic, Patient.\n• The "Not only... but also..." compliment structure.\n• All words are added to your active Vocabulary Bank!',
        visualType: 'english'
      }
    ]
  },

  // 4. PLACES IN TOWN & DIRECTIONS
  'eng-places': {
    lessonId: 'eng-places',
    subject: 'Tiếng Anh',
    themeId: 'eng-places',
    title: 'Places in Town & Asking for Directions',
    objective: 'Nhận diện các địa điểm công cộng trong thành phố và sử dụng các mẫu câu hỏi đường lịch sự "Excuse me, how do I get to...?"',
    estimatedMinutes: 12,
    tags: ['Places', 'Directions', 'Travel', 'Polite English', 'Speaking'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Từ vựng địa điểm: Library (/ˈlaɪ.brər.i/), Bookstore (/ˈbʊk.stɔːr/), Coffee shop (/ˈkɒf.i ʃɒp/), Bus station (/bʌs ˈsteɪ.ʃən/).',
      'Mẫu câu hỏi đường lịch sự: "Excuse me, could you tell me how to get to...?", "Is it within walking distance?".',
      'Từ chỉ phương hướng: Turn left, Turn right, Go straight ahead, Across from, Next to.'
    ],
    activities: [
      {
        id: 'eng-pl-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Step 1: Key Public Places in Town (Địa điểm trong phố)',
        badge: 'Recognition',
        content: 'Master essential city destination vocabulary:\n\n1. Public Library (/ˈlaɪ.brər.i/): Thư viện công cộng\n2. Bookstore (/ˈbʊk.stɔːr/): Hiệu sách\n3. Coffee shop (/ˈkɒf.i ʃɒp/): Quán cà phê\n4. Bus station (/bʌs ˈsteɪ.ʃən/): Bến xe buýt\n5. Pharmacy (/ˈfɑː.mə.si/): Hiệu thuốc tây',
        contextSnippet: 'Topic: Navigating Town and City Places',
        visualType: 'english'
      },
      {
        id: 'eng-pl-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Step 2: Polite Direction Questions (Mẫu câu hỏi đường)',
        badge: 'Polite English',
        content: 'When asking a stranger on the street for directions, English speakers always begin with "Excuse me" and a polite modal verb (could/would).',
        question: {
          prompt: 'Which question is the most polite and natural way to ask for directions?',
          options: [
            'Excuse me, could you please tell me how to get to the central library?',
            'Where is library? Tell me now.',
            'I go to library immediately.',
            'Library is big or small?'
          ],
          correctAnswer: 'Excuse me, could you please tell me how to get to the central library?',
          hints: ['Starts with "Excuse me"', 'Uses "could you please tell me..."', 'Answer is: Excuse me, could you please tell me...'],
          explanation: 'Chính xác! "Excuse me, could you please tell me..." là mẫu câu vàng trong giao tiếp quốc tế.'
        }
      },
      {
        id: 'eng-pl-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'matching',
        title: 'Step 3: Direction Signs & Phrases (Chỉ đường)',
        badge: 'Prepositions',
        content: 'Match the directional phrase with its navigation meaning:',
        question: {
          prompt: 'Match English navigation directions with Vietnamese meanings:',
          pairs: [
            { left: 'Go straight ahead', right: 'Đi thẳng về phía trước' },
            { left: 'Turn left at the traffic light', right: 'Rẽ trái tại cột đèn giao thông' },
            { left: 'Next to the coffee shop', right: 'Nằm ngay bên cạnh quán cà phê' },
            { left: 'Across from the park', right: 'Nằm ở phía đối diện công viên' }
          ],
          correctAnswer: 'matched',
          hints: ['Straight là thẳng', 'Turn left là rẽ trái', 'Next to là bên cạnh', 'Across from là đối diện'],
          explanation: 'Great job! These 4 spatial prepositions are vital for clear navigation.'
        }
      },
      {
        id: 'eng-pl-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'fillBlank',
        title: 'Step 4: Checking Distance (Hỏi khoảng cách)',
        badge: 'Useful Idiom',
        content: 'Complete the common question asking if a place is near enough to walk to:',
        question: {
          prompt: 'Fill in the blank to complete the phrase "trong cự ly đi bộ":',
          blankSentence: 'Is the new bookstore within [[answer]] distance from here?',
          optionsBank: ['walking', 'running', 'driving', 'desk'],
          correctAnswer: 'walking',
          hints: ['Idiom: within walking distance (có thể đi bộ tới được)', 'Answer is walking'],
          explanation: 'Perfect! "within walking distance" means you can easily walk there in 5-10 minutes.'
        }
      },
      {
        id: 'eng-pl-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'ordering',
        title: 'Step 5: Giving Step-by-Step Directions (Chỉ đường từng bước)',
        badge: 'Production',
        content: 'Arrange the sequence of direction instructions for a lost tourist looking for the bookstore:',
        question: {
          prompt: 'Order the directions logically:',
          items: [
            { id: 'dir-1', text: '1. Go straight ahead for about two blocks.', correctOrder: 1 },
            { id: 'dir-2', text: '2. Turn right when you see the large post office.', correctOrder: 2 },
            { id: 'dir-3', text: '3. Walk past the peaceful coffee shop.', correctOrder: 3 },
            { id: 'dir-4', text: '4. The bookstore is on your left, across from the park.', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Go straight -> Turn right -> Walk past -> It is on your left'],
          explanation: 'Awesome! Clean, sequential directions with landmarks.'
        }
      },
      {
        id: 'eng-pl-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Step 6: Real-World Scenario: Catching the bus',
        badge: 'Travel Simulation',
        content: 'You arrive in a new city and need to take the bus to your university.',
        question: {
          prompt: 'What is the most effective question to ask a station clerk?',
          options: [
            'Excuse me, which bus goes to the National University, please?',
            'I like bus very much.',
            'Where is my notebook?',
            'The bus is red and big.'
          ],
          correctAnswer: 'Excuse me, which bus goes to the National University, please?',
          hints: ['Direct, polite inquiry about the correct bus line', 'Starts with Excuse me'],
          explanation: 'Spot on! This gets you the exact bus number and platform immediately.'
        }
      },
      {
        id: 'eng-pl-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Step 7: Destination Recall',
        badge: 'Recall',
        content: 'Test your vocabulary retention:',
        question: {
          prompt: 'Fill in the blank:',
          blankSentence: 'I am heading to the quiet city [[answer]] to borrow textbooks and study for my exam.',
          optionsBank: ['library', 'bus', 'break', 'curious'],
          correctAnswer: 'library',
          hints: ['Place full of books to borrow', 'Thư viện', 'Answer is library'],
          explanation: 'Brilliant! "heading to the quiet city library..."'
        }
      },
      {
        id: 'eng-pl-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Step 8: Lesson Recap & Saved Vocabulary',
        badge: 'Mastery',
        content: 'You have mastered Places in Town & Directions:\n• Library, Bookstore, Coffee shop, Bus station, Pharmacy.\n• Direction prepositions: Go straight, Turn left/right, Across from.\n• Polite inquiry: "Excuse me, could you tell me how to get to...?"\n\nAll saved to your RIVER Vocabulary Bank!',
        visualType: 'english'
      }
    ]
  },

  // 5. PRACTICAL DAILY CONVERSATION & CAFÉ ORDERING
  'eng-conversation': {
    lessonId: 'eng-conversation',
    subject: 'Tiếng Anh',
    themeId: 'eng-conversation',
    title: 'Practical Conversation: Ordering Food & Drinks at a Café',
    objective: 'Thực hành hội thoại gọi món tự nhiên, hỏi giá tiền và yêu cầu lịch sự bằng các mẫu câu chuẩn bản xứ',
    estimatedMinutes: 12,
    tags: ['Conversation', 'Café', 'Ordering', 'Roleplay', 'Speaking'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Mẫu câu gọi món lịch sự: "Could I please have a...?", "I would like an iced latte with less sugar".',
      'Hỏi kích cỡ & mang đi: "For here or to go?", "Small, medium, or large?".',
      'Hỏi giá và thanh toán: "How much is that in total?", "Can I pay by card/cash?".'
    ],
    activities: [
      {
        id: 'eng-c-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Step 1: Essential Café Vocabulary & Phrases (Từ vựng gọi món)',
        badge: 'Recognition',
        content: 'Master natural café ordering expressions:\n\n• "Could I have a...?" (/kʊd aɪ hæv ə/): Cho tôi xin một...\n• "For here or to go?" (Uống tại quán hay mang về?)\n• "Less sugar / No ice" (Ít đường / Không đá)\n• "How much is that?" (Hết bao nhiêu tiền?)\n• "Keep the change" (Giữ lại tiền thừa)',
        contextSnippet: 'Topic: Coffee Shop & Restaurant Dialogues',
        visualType: 'english'
      },
      {
        id: 'eng-c-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Step 2: Natural Ordering Structures (Cách gọi món tự nhiên)',
        badge: 'Native Phrasing',
        content: 'Native speakers rarely say "I want a coffee" because it sounds demanding. Instead, they use polite requests like "Could I have..." or "I would like...".',
        question: {
          prompt: 'Which phrase is the most natural and polite way to order a drink?',
          options: [
            'Could I please have an iced Americano with no sugar?',
            'Give me iced Americano right now.',
            'I want drink fast.',
            'Coffee is good today.'
          ],
          correctAnswer: 'Could I please have an iced Americano with no sugar?',
          hints: ['Polite conditional request: Could I please have...', 'Answer is: Could I please have an iced Americano...'],
          explanation: 'Chính xác! "Could I please have..." kết hợp yêu cầu cụ thể (no sugar) là chuẩn mực giao tiếp lịch thiệp.'
        }
      },
      {
        id: 'eng-c-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'matching',
        title: 'Step 3: Barista Questions & Customer Responses (Phản xạ đối thoại)',
        badge: 'Dialogue Matching',
        content: 'Match the question asked by the barista with the proper customer reply:',
        question: {
          prompt: 'Match the barista question on the left with the customer answer on the right:',
          pairs: [
            { left: 'What can I get started for you today?', right: 'Could I have a warm cappuccino, please?' },
            { left: 'For here or to go?', right: 'To go, please. I have a bus to catch.' },
            { left: 'What size would you like?', right: 'A medium cup, please.' },
            { left: 'How would you like to pay?', right: 'Can I pay contactless with my card?' }
          ],
          correctAnswer: 'matched',
          hints: ['What can I get -> order drink', 'For here or to go -> To go', 'Size -> Medium', 'How to pay -> By card'],
          explanation: 'Great job! You navigated the entire counter ordering dialogue smoothly.'
        }
      },
      {
        id: 'eng-c-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'fillBlank',
        title: 'Step 4: Customizing your Drink (Tùy chỉnh món uống)',
        badge: 'Customization',
        content: 'Complete your drink preference request at the counter:',
        question: {
          prompt: 'Fill in the blank:',
          blankSentence: 'Could you make my iced tea with [[answer]] sugar, please? I prefer it not too sweet.',
          optionsBank: ['less', 'more', 'all', 'desk'],
          correctAnswer: 'less',
          hints: ['Opposite of more sweet', 'Ít đường', 'Answer is less'],
          explanation: 'Perfect! "with less sugar, please."'
        }
      },
      {
        id: 'eng-c-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'ordering',
        title: 'Step 5: Complete Café Transaction Sequence',
        badge: 'Flow Simulation',
        content: 'Arrange the dialogue turns in natural conversational order from greeting to goodbye:',
        question: {
          prompt: 'Order the conversation turns:',
          items: [
            { id: 'caf-1', text: '1. Barista: "Hi there! What can I get for you today?"', correctOrder: 1 },
            { id: 'caf-2', text: '2. You: "Could I have a medium hot latte to go, please?"', correctOrder: 2 },
            { id: 'caf-3', text: '3. Barista: "Sure thing! That will be $4.50. Cash or card?"', correctOrder: 3 },
            { id: 'caf-4', text: '4. You: "By card, please. Here you go. Thank you!"', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Greeting -> Order -> Price & Payment method -> Card & Thanks'],
          explanation: 'Awesome! A complete, authentic 15-second counter interaction.'
        }
      },
      {
        id: 'eng-c-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Step 6: Asking for Wi-Fi & Workspace at the café',
        badge: 'Practical Needs',
        content: 'You sit down with your laptop to study and want to connect to the internet.',
        question: {
          prompt: 'How do you politely ask the staff for the Wi-Fi password?',
          options: [
            'Excuse me, could you please share the Wi-Fi password with me?',
            'Internet is here? Give password.',
            'I have laptop, you have Wi-Fi.',
            'No ice in my coffee.'
          ],
          correctAnswer: 'Excuse me, could you please share the Wi-Fi password with me?',
          hints: ['Polite and natural: Excuse me, could you please share the Wi-Fi password...'],
          explanation: 'Spot on! Fluent, courteous, and effective.'
        }
      },
      {
        id: 'eng-c-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Step 7: Polite Request Recall',
        badge: 'Recall',
        content: 'Fill in the modal verb that makes requests polite:',
        question: {
          prompt: 'Complete the golden request frame:',
          blankSentence: '[[answer]] I please have the receipt, please?',
          optionsBank: ['Could', 'Will', 'Am', 'Must'],
          correctAnswer: 'Could',
          hints: ['Polite past modal of Can', 'Starts with C...', 'Answer is Could'],
          explanation: 'Brilliant! "Could I please have..." is the most versatile phrase in English.'
        }
      },
      {
        id: 'eng-c-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Step 8: Lesson Recap & Saved Vocabulary',
        badge: 'Mastery',
        content: 'You mastered Practical Café & Daily Conversation!\n• "Could I please have...?"\n• "For here or to go?", "Less sugar / no ice".\n• Asking prices and Wi-Fi access effortlessly.\n\nAll conversational phrases have been permanently stored in your RIVER Vocabulary Bank!',
        visualType: 'english'
      }
    ]
  }
};
