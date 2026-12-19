const appNavigation = (() => {
  let restoring = false;

  function visit(section, item = null, replace = false) {
    if (restoring) return;
    const previous = history.state?.eggScreen;
    if (previous?.section === section && previous.item === item) return;
    if (previous && !replace) {
      const day = document.querySelector('#prep-date')?.value;
      history.replaceState({ eggScreen: { ...previous, day, pickedOn: dateKey(), scroll: window.scrollY } }, '');
    }
    const next = { eggScreen: { section, item } };
    if (!previous || replace) history.replaceState(next, '');
    else history.pushState(next, '');
  }

  function restore(screen) {
    restoring = true;
    try {
      if (dialog.open) dialog.close();
      const { section, item } = screen;
      switch (section) {
        case 'curriculum': course.open(item); break;
        case 'wh': whLesson.open(); break;
        case 'mybook': myBook.open(item); break;
        case 'reading-workbook': myBook.workbook(item); break;
        case 'reading-list': myBook.menu(true); break;
        case 'book-list': study.menu(item); break;
        case 'books': study.library(); break;
        case 'stanley': stanley.restore(item); break;
        case 'study': study.open(item); break;
        case 'prep': prep.open(item); break;
        case 'v': item === null ? listV() : vocab(item); break;
        case 'r': item === null ? listR() : read(item); break;
        case 'g': item === null ? listGrammar() : grammar(item); break;
        case 'arcade': arcade(item); break;
        case 'notes': notes(); break;
        case 'word-review': notebook.start(); break;
        default:
          home();
          if (screen.day && screen.pickedOn === dateKey()) {
            const picker = document.querySelector('#prep-date');
            picker.value = screen.day;
            prep.choose(picker.value);
          }
      }
      window.scrollTo(0, screen.scroll || 0);
    } finally {
      restoring = false;
    }
  }

  function rememberHomeDay(day) {
    const screen = history.state?.eggScreen;
    if (screen?.section === 'home' && !restoring) {
      history.replaceState({ eggScreen: { ...screen, day, pickedOn: dateKey() } }, '');
    }
  }

  function init() {
    window.addEventListener('popstate', event => {
      if (event.state?.eggScreen) restore(event.state.eggScreen);
    });
    if (history.state?.eggScreen) restore(history.state.eggScreen);
    else home();
  }
  return { visit, rememberHomeDay, init };
})();
