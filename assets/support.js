// Filter on this page only. Preserve open answers while narrowing the list.
(() => {
  const search = document.querySelector('.help-search');
  const input = search.querySelector('input');
  const result = search.querySelector('output');
  const groups = document.querySelectorAll('.help-topics section');
  function filter() {
    const terms = input.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const group of groups) {
      const title = group.querySelector('h2').textContent;
      let matches = 0;
      for (const answer of group.querySelectorAll('details')) {
        const text = (title + ' ' + answer.textContent).toLowerCase();
        answer.hidden = !terms.every(term => text.includes(term));
        if (!answer.hidden) matches++;
      }
      group.hidden = matches === 0;
      count += matches;
    }
    result.textContent = count ? count + (count === 1 ? ' question' : ' questions') : 'No matches. Try a shorter search or email us.';
  }
  input.addEventListener('input', filter);
  window.addEventListener('hashchange', () => {
    const answer = document.getElementById(location.hash.slice(1));
    if (answer?.matches('details')) {
      input.value = '';
      filter();
      answer.open = true;
      answer.scrollIntoView();
    }
  });
  search.hidden = false;
  filter();
})();
