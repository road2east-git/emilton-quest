// December 2026. Tasks belong to the day on which they are due.
window.curriculumDays.push(
  {
    day: 1, week: 1,
    classes: [
      {subject: "문학", books: ["reading", "comp"], title: "Lesson 5 · Wild Weather", activity: "어휘 토론 · 독해 워크북 54–60쪽"},
      {subject: "문학", books: ["reading", "comp"], title: "Lesson 5 · Wild Weather", activity: "내용 이해, 등장인물과 줄거리, 비판적 토론 · 독해 워크북 62–66쪽"},
      {subject: "어휘", books: ["vocab", "vocabwb"], title: "Unit 7A", activity: "어휘 본책 76–80쪽"}
    ],
    tasks: [
      {id: "study-55", book: "comp", text: "55–57쪽 공부하기"},
      {id: "complete-58", book: "comp", text: "58쪽 풀기"},
      {id: "read-103", book: "reading", text: "103–122쪽 두 번 읽기"},
      {id: "complete-63", book: "comp", text: "63–64쪽 풀기"},
      {id: "bring-purple", book: "vocab", text: "Vocabulary Purple 본책 가져가기"},
      {id: "bring-log", book: "log", text: "1000+ Reading Log 가져가기"}
    ]
  },
  {
    day: 3, week: 1,
    classes: [
      {subject: "문학 쓰기", books: ["reading", "writing"], title: "Lesson 5 · Wild Weather", activity: "글 쓸 내용 준비하기와 초고 쓰기 · 쓰기 워크북 18–20쪽", quiz: "Lesson 5 어휘 퀴즈 · 독해 워크북 55–57쪽"},
      {subject: "문학", books: ["reading", "comp"], title: "Lesson 6 · Cloudette", activity: "어휘 토론 · 독해 워크북 67–73쪽", quiz: "Lesson 5 독해 퀴즈 · 독해 워크북 62–66쪽"},
      {subject: "문법", books: ["grammar", "grammarwb"], title: "Unit 18 · Can (Ability)", activity: "할 수 있는지 묻고 Yes/No로 답하기 · 문법 본책 92–95쪽"}
    ],
    tasks: [
      {id: "rewrite-17", cancelled: true, book: "writing", text: "16쪽 미완성분이 있으면 마치기", note: "17쪽 다시 쓰기는 생략해요."},
      {id: "rewrite-61", initialDone: true, book: "comp", text: "60쪽 미완성분이 있으면 마치기", note: "61쪽 다시 쓰기는 생략해요."},
      {id: "study-68", initialDone: true, book: "comp", text: "68–70쪽 공부하기"},
      {id: "complete-71", initialDone: true, book: "comp", text: "71쪽 풀기"},
      {id: "complete-36", cancelled: true, book: "grammarwb", text: "36–37쪽 풀기"}
    ]
  },
  {
    day: 8, week: 2,
    classes: [
      {subject: "평가", books: [], title: "Diagnostic Term Test", activity: "학기 진단평가"},
      {subject: "문학", books: ["reading", "comp"], title: "Lesson 6 · Cloudette", activity: "내용 이해, 등장인물과 줄거리 · 독해 워크북 75–77쪽", quiz: "Lesson 6 어휘 퀴즈 · 독해 워크북 68–70쪽"}
    ],
    tasks: [
      {id: "read-131", book: "reading", text: "131–150쪽 두 번 읽기"},
      {id: "rewrite-74", book: "comp", text: "73쪽 미완성분이 있으면 마치기", note: "74쪽 다시 쓰기는 생략해요."},
      {id: "complete-76", book: "comp", text: "76–77쪽 풀기"},
      {id: "bring-log", book: "log", text: "1000+ Reading Log 가져가기"}
    ]
  },
  {
    day: 10, week: 2,
    classes: [
      {subject: "문학", books: ["reading", "comp"], title: "Lesson 6 · Cloudette", activity: "비판적 토론 · 독해 워크북 78–79쪽"},
      {subject: "문학 쓰기", books: ["reading", "writing"], title: "Lesson 6 · Cloudette", activity: "글 쓸 내용 준비하기와 초고 쓰기 · 쓰기 워크북 22–24쪽"},
      {subject: "어휘", books: ["vocab", "vocabwb"], title: "Unit 7B", activity: "어휘 본책 81–82쪽", quiz: "Unit 7A 단어 뜻 퀴즈 · 어휘 본책 78–79쪽"}
    ],
    tasks: [
      {id: "read-131", book: "reading", text: "131–150쪽 두 번 읽기"},
      {id: "rewrite-21", book: "writing", text: "20쪽 미완성분이 있으면 마치기", note: "21쪽 다시 쓰기는 생략해요."},
      {id: "complete-52", book: "vocabwb", text: "52–53쪽 풀기"}
    ]
  },
  {
    day: 15, week: 3,
    classes: [
      {subject: "문학", books: ["reading", "comp"], title: "Lesson 7 · Get Ready For Weather", activity: "어휘 토론 · 독해 워크북 80–86쪽", quiz: "Lesson 6 독해 퀴즈 · 독해 워크북 75–79쪽"},
      {subject: "문학", books: ["reading", "comp"], title: "Lesson 7 · Get Ready For Weather", activity: "내용 이해, 등장인물과 줄거리 · 독해 워크북 88–90쪽"},
      {subject: "어휘", books: ["vocab", "vocabwb"], title: "Unit 7", activity: "쓰기 연습 · 어휘 워크북 56쪽과 58쪽", quiz: "Unit 7B 단어 뜻과 뜻 연결하기 퀴즈 · 어휘 본책 78–80쪽"}
    ],
    tasks: [
      {id: "study-81", book: "comp", text: "81–83쪽 공부하기"},
      {id: "complete-84", book: "comp", text: "84쪽 풀기"},
      {id: "read-159", book: "reading", text: "159–168쪽 두 번 읽기"},
      {id: "complete-89", book: "comp", text: "89–90쪽 풀기"},
      {id: "complete-54", book: "vocabwb", text: "54–55쪽 풀기"},
      {id: "definition-56", book: "vocabwb", text: "56쪽과 58쪽에 단어 뜻(D) 쓰기", note: "질문에는 답을 쓰지 않아요."},
      {id: "bring-log", book: "log", text: "1000+ Reading Log 가져가기"},
      {id: "bring-report", book: "report", text: "Book Report 가져가기"}
    ]
  },
  {
    day: 17, week: 3,
    classes: [
      {subject: "문학", books: ["reading", "comp"], title: "Lesson 7 · Get Ready For Weather", activity: "비판적 토론 · 독해 워크북 91–92쪽", quiz: "Lesson 7 어휘 퀴즈 · 독해 워크북 81–83쪽"},
      {subject: "문학 쓰기", books: ["reading", "writing"], title: "Lesson 7 · Get Ready For Weather", activity: "글 쓸 내용 준비하기와 초고 쓰기 · 쓰기 워크북 26–28쪽"},
      {subject: "문법", books: ["grammar", "grammarwb"], title: "Unit 19 · Adjectives", activity: "형용사 · 문법 본책 96–99쪽"}
    ],
    tasks: [
      {id: "read-159", book: "reading", text: "159–168쪽 두 번 읽기"},
      {id: "rewrite-87", book: "comp", text: "86쪽 미완성분이 있으면 마치기", note: "87쪽 다시 쓰기는 생략해요."},
      {id: "rewrite-25", book: "writing", text: "24쪽 미완성분이 있으면 마치기", note: "25쪽 다시 쓰기는 생략해요."},
      {id: "complete-38", book: "grammarwb", text: "38–39쪽 풀기"}
    ]
  }
);
