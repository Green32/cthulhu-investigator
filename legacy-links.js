const sectionPages = {
  rolls: 'characteristics.html',
  arrays: 'characteristics.html',
  points: 'characteristics.html',
  age: 'characteristics.html',
  movement: 'attributes.html',
  combat: 'attributes.html',
};

const section = window.location.hash.slice(1);
if (Object.hasOwn(sectionPages, section)) {
  window.location.replace(sectionPages[section] + '#' + section);
}
