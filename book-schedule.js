function lessonDates(book, unit) {
  const dates = curriculumDays.filter(day => day.classes.some(c => {
    if (!c.books.includes(book)) return false;
    const range = c.title.match(/(?:Lesson|Unit) (\d+)(?:[–-](\d+))?/);
    return range && unit >= Number(range[1]) && unit <= Number(range[2] || range[1]);
  }));
  const format = new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Seoul'});
  return dates.map(d => ' <span class="lesson-date">('+format.format(new Date(course.date(d)+'T12:00:00Z'))+')</span>').join('');
}
