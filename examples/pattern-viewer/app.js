const content = document.querySelector('#content');
const refreshButton = document.querySelector('#refresh');
const categoryTemplate = document.querySelector('#category-template');
const itemTemplate = document.querySelector('#item-template');

async function loadPatterns() {
  content.innerHTML = '<p class="status">Loading pattern catalog…</p>';

  try {
    const response = await fetch('patterns.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Unable to load patterns.json (status ${response.status})`);
    }

    const data = await response.json();
    renderCategories(data.categories ?? []);
  } catch (error) {
    content.innerHTML = `
      <section class="error">
        <h2>Something went wrong</h2>
        <p>${error.message}</p>
        <p>
          Double-check that this project is being served from a local web server.
          If you opened the <code>index.html</code> file directly, browsers may
          block <code>fetch</code> requests for local JSON files.
        </p>
      </section>
    `;
  }
}

function renderCategories(categories) {
  content.innerHTML = '';

  if (!categories.length) {
    content.innerHTML = '<p class="status">No categories were found in the data file.</p>';
    return;
  }

  for (const category of categories) {
    const categoryNode = categoryTemplate.content.firstElementChild.cloneNode(true);
    const toggle = categoryNode.querySelector('.category-toggle');
    const name = categoryNode.querySelector('.category-name');
    const description = categoryNode.querySelector('.category-description');
    const list = categoryNode.querySelector('.resource-list');

    name.textContent = category.name;
    description.textContent = category.description ?? '';

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      list.hidden = expanded;
    });

    toggle.click(); // start expanded

    const items = Array.isArray(category.items) ? category.items : [];
    for (const item of items) {
      const itemNode = itemTemplate.content.firstElementChild.cloneNode(true);
      const link = itemNode.querySelector('.resource-link');
      const summary = itemNode.querySelector('.resource-summary');

      link.textContent = item.title;
      link.href = item.url;
      summary.textContent = item.summary ?? '';

      list.appendChild(itemNode);
    }

    if (!items.length) {
      list.innerHTML = '<li class="resource-item">No resources listed yet.</li>';
    }

    content.appendChild(categoryNode);
  }
}

refreshButton?.addEventListener('click', () => {
  loadPatterns();
});

loadPatterns();
