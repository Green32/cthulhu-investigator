(() => {
  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function appendInline(node, text) {
    for (const [index, part] of text.split(/(\*\*[^*]+\*\*|\n)/).entries()) {
      if (index % 2 === 0) {
        node.append(part);
      } else if (part === '\n') {
        node.append(element('br'));
      } else {
        node.append(element('strong', part.slice(2, -2)));
      }
    }
  }

  function table(section) {
    const { headers, rows, layout = '', numeric_columns: numericColumns = [] } = section;
    if (headers.length === 0 || rows.some((row) => row.length !== headers.length)) {
      throw new Error('Table row width does not match its headers.');
    }
    const wrapper = element('div');
    wrapper.className = 'table-wrap';
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', section.label);
    wrapper.tabIndex = 0;

    const grid = element('table');
    grid.className = layout;
    const renderRow = (values, heading) => {
      const row = element('tr');
      for (const [index, value] of values.entries()) {
        const cell = element(heading || index === 0 ? 'th' : 'td');
        if (heading || index === 0) cell.scope = heading ? 'col' : 'row';
        if (numericColumns.includes(index)) cell.className = 'number';
        appendInline(cell, value);
        row.append(cell);
      }
      return row;
    };

    const head = element('thead');
    head.append(renderRow(headers, true));
    const body = element('tbody');
    for (const row of rows) body.append(renderRow(row, false));
    grid.append(head, body);
    wrapper.append(grid);
    return wrapper;
  }

  function professions({ entries }) {
    const list = document.createDocumentFragment();
    for (const entry of entries) {
      const card = element('details');
      card.className = 'job';
      const title = element('summary');
      const name = element('span', entry.name);
      name.className = 'name';
      const meta = element('span', entry.points + ' · Средства ' + entry.credit);
      meta.className = 'meta';
      title.append(name, meta);

      const skills = element('p');
      skills.className = 'job-skills';
      skills.append(element('strong', 'Навыки.'), ' ');
      appendInline(skills, entry.skills);

      const contacts = element('p');
      contacts.append(element('strong', 'Знакомства.'), ' ');
      appendInline(contacts, entry.contacts);
      const source = element('p', 'Краткое руководство, стр. ' + entry.source_page);
      source.className = 'note';

      card.append(title, skills, contacts, source);
      list.append(card);
    }
    return list;
  }

  function items({ entries }) {
    const list = element('ul');
    for (const entry of entries) {
      const row = element('li');
      row.append(element('strong', entry.group + '.'), ' ');
      appendInline(row, entry.items.join(', ') + '.');
      list.append(row);
    }
    return list;
  }

  const renderers = { table, professions, items };
  for (const target of document.querySelectorAll('[data-guide-section]')) {
    const key = target.dataset.guideSection;
    const [family, name] = key.split('.');
    try {
      const section = window.guideData?.[family]?.[name];
      target.replaceChildren(renderers[section.kind](section));
    } catch (error) {
      const message = element('p', 'Данные для этого блока не загрузились. Проверь файлы в папке data.');
      message.className = 'note';
      target.replaceChildren(message);
      console.error('Guide data: ' + key, error);
    }
  }
})();
