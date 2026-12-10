const search = document.getElementById('profession-search');
const list = document.getElementById('profession-list');
const count = document.getElementById('profession-count');
const empty = document.getElementById('profession-empty');

function searchText(text) {
  return text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
}

const professions = [...list.querySelectorAll('.job')].map((entry) => ({
  entry,
  text: searchText(entry.querySelector('.name').textContent + ' ' + entry.querySelector('.job-skills').textContent),
}));

function filterProfessions() {
  const words = searchText(search.value).split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const { entry, text } of professions) {
    const visible = words.every((word) => text.includes(word));
    entry.hidden = !visible;
    shown += Number(visible);
  }
  count.textContent = 'Найдено ' + shown + ' из ' + professions.length;
  empty.hidden = shown !== 0;
}

if (professions.length > 0) {
  search.closest('.catalog-search').hidden = false;
  search.addEventListener('input', filterProfessions);
  filterProfessions();
}
