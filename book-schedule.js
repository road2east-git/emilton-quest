function bookSchedule(book) {
  const materials = {
    reading: ['reading','comp','writing'],
    vocab: ['vocab','vocabwb'],
    grammar: ['grammar','grammarwb']
  }[book];
  const days = curriculumDays.map(day => ({
    day,
    classes: day.classes.filter(c => c.books.includes(book)),
    tasks: day.tasks.filter(t => materials.includes(t.book))
  })).filter(row => row.classes.length || row.tasks.length);
  if (!days.length) return;

  const anchor = prep.chosenDay();
  const saved = history.state?.eggScreen?.bookDay;
  const initial = days.find(row => row.day.day === saved) ||
    days.find(row => row.day.day >= anchor) || days.at(-1);
  const section = document.createElement('section');
  section.className = 'book-schedule';
  section.innerHTML = '<h2>등원일별 예습</h2><label>등원일 <select class="book-day"></select></label><div class="book-agenda" aria-live="polite"></div>';
  app.querySelector('h1').after(section);
  const all = document.createElement('h2');
  all.textContent = '전체 단원';
  section.after(all);
  const picker = section.querySelector('select');
  for (const {day} of days) picker.add(new Option(course.label(day),day.day));
  picker.value = initial.day.day;
  function render() {
    const {day,classes,tasks} = days.find(row => row.day.day === Number(picker.value));
    const heading = title => '<h3>'+title+'</h3>';
    const list = items => '<ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>';
    const quizzes = classes.filter(c=>c.quiz).map(c=>esc(c.quiz));
    section.querySelector('.book-agenda').innerHTML =
      (classes.length ? heading('당일 수업') + list(classes.map(c=>'<strong>'+esc(c.title)+'</strong><br>'+esc(c.activity))) : '') +
      (quizzes.length ? heading('당일 퀴즈') + '<div class="quiz-line">'+list(quizzes)+'</div>' : '') +
      (tasks.length ? heading('당일 제출할 숙제와 준비물') + list(tasks.map(t=>esc(course.bookTitle(t.book))+' — '+esc(t.text)+(t.cancelled?' (취소)':'')+(t.note?' '+esc(t.note):''))) : '') +
      myBook.entries(day.day,book);
    const screen = history.state?.eggScreen;
    if (screen) history.replaceState({...history.state,eggScreen:{...screen,bookDay:day.day}},'');
  }
  picker.onchange = render;
  render();
}
