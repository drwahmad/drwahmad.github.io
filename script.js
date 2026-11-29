(function () {
  const root = document.documentElement;
  const theme = document.querySelector('[data-theme-toggle]');
  const menu = document.querySelector('[data-menu-toggle]');
  const links = document.querySelector('[data-nav-links]');

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('waqar-theme'); } catch (e) {}
  if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;

  if (theme) {
    const updateThemeButton = () => {
      theme.textContent = root.dataset.theme === 'dark' ? '☀' : '☾';
      theme.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    };
    theme.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('waqar-theme', root.dataset.theme); } catch (e) {}
      updateThemeButton();
    });
    updateThemeButton();
  }

  if (menu && links) {
    menu.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
      menu.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
    }));
  }

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const list = document.getElementById('pub-list');
  if (list && Array.isArray(window.PUBLICATIONS)) {
    const search = document.getElementById('pub-search');
    const yearSelect = document.getElementById('pub-year');
    const topicSelect = document.getElementById('pub-topic');
    const count = document.getElementById('pub-count');
    const records = window.PUBLICATIONS.slice().sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      return Number(String(a.id).replace(/\D/g, '')) - Number(String(b.id).replace(/\D/g, ''));
    });
    const years = Array.from(new Set(records.map(row => String(row.year)))).sort((a, b) => Number(b) - Number(a));
    const topics = Array.from(new Set(records.map(row => row.topic))).sort();
    years.forEach(year => {
      const option = document.createElement('option');
      option.value = year;
      option.textContent = year;
      yearSelect.appendChild(option);
    });
    topics.forEach(topic => {
      const option = document.createElement('option');
      option.value = topic;
      option.textContent = topic;
      topicSelect.appendChild(option);
    });

    const makeLink = (label, href) => {
      const a = document.createElement('a');
      a.textContent = label + ' ↗';
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      return a;
    };

    const render = () => {
      const term = search.value.trim().toLowerCase();
      const year = yearSelect.value;
      const topic = topicSelect.value;
      const filtered = records.filter(row => {
        const haystack = [row.title, row.citation, row.topic, row.id].join(' ').toLowerCase();
        return (!term || haystack.includes(term)) &&
          (!year || String(row.year) === year) &&
          (!topic || row.topic === topic);
      });
      list.replaceChildren();
      const grouped = new Map();
      filtered.forEach(row => {
        const key = String(row.year);
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key).push(row);
      });
      grouped.forEach((rows, yearKey) => {
        const section = document.createElement('section');
        section.className = 'pub-year';
        const heading = document.createElement('h2');
        heading.textContent = yearKey;
        section.appendChild(heading);
        rows.forEach(row => {
          const article = document.createElement('article');
          article.className = 'publication';
          const id = document.createElement('div');
          id.className = 'publication-id';
          id.textContent = row.id;
          const body = document.createElement('div');
          if (row.status && row.status !== 'Published article or chapter') {
            const status = document.createElement('span');
            status.className = 'pub-status';
            status.textContent = row.status;
            body.appendChild(status);
          }
          const title = document.createElement('h3');
          title.textContent = row.title;
          body.appendChild(title);
          const citation = document.createElement('p');
          citation.className = 'citation';
          citation.textContent = row.citation || 'Citation details not listed in the supplied record.';
          body.appendChild(citation);
          const topicTag = document.createElement('span');
          topicTag.className = 'pub-topic';
          topicTag.textContent = row.topic;
          body.appendChild(topicTag);
          const linkRow = document.createElement('div');
          linkRow.className = 'publication-links';
          if (row.pmid) linkRow.appendChild(makeLink('PubMed · PMID ' + row.pmid, 'https://pubmed.ncbi.nlm.nih.gov/' + encodeURIComponent(row.pmid) + '/'));
          else {
            const noPmid = document.createElement('span');
            noPmid.textContent = 'No PMID listed';
            linkRow.appendChild(noPmid);
          }
          if (row.pmcid) linkRow.appendChild(makeLink('PMC ' + row.pmcid, 'https://pmc.ncbi.nlm.nih.gov/articles/' + encodeURIComponent(row.pmcid) + '/'));
          if (row.doi) linkRow.appendChild(makeLink('DOI ' + row.doi, 'https://doi.org/' + encodeURI(row.doi)));
          body.appendChild(linkRow);
          article.appendChild(id);
          article.appendChild(body);
          section.appendChild(article);
        });
        list.appendChild(section);
      });
      count.textContent = 'Showing ' + filtered.length + ' of ' + records.length + ' records';
      if (!filtered.length) {
        const empty = document.createElement('p');
        empty.className = 'note';
        empty.textContent = 'No records match these filters.';
        list.appendChild(empty);
      }
    };
    search.addEventListener('input', render);
    yearSelect.addEventListener('change', render);
    topicSelect.addEventListener('change', render);
    render();
  }
})();
