document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const search = document.getElementById('menuSearch');
  const categoryPills = document.querySelectorAll('.pill');
  const vegOnly = document.getElementById('vegOnlyBtn');
  const popularOnly = document.getElementById('popularOnlyBtn');
  const sort = document.getElementById('sortSelect');
  const resultsCount = document.getElementById('resultsCount');
  const noResults = document.getElementById('noResults');

  let category = new URLSearchParams(location.search).get('category') || 'all';
  let veg = false;
  let popular = false;

  categoryPills.forEach(pill => {
    if (pill.dataset.category === category) {
      categoryPills.forEach(item => item.classList.remove('active'));
      pill.classList.add('active');
    }
  });

  function render() {
    let items = getMenu().filter(item => {
      const matchesCategory = category === 'all' || item.category === category;
      const matchesSearch = !search.value || `${item.name} ${item.category} ${item.desc}`.toLowerCase().includes(search.value.toLowerCase());
      const matchesVeg = !veg || item.veg;
      const matchesPopular = !popular || item.popular;
      return matchesCategory && matchesSearch && matchesVeg && matchesPopular;
    });

    if (sort.value === 'price-low') items.sort((a, b) => a.price - b.price);
    if (sort.value === 'price-high') items.sort((a, b) => b.price - a.price);
    if (sort.value === 'rating') items.sort((a, b) => b.rating - a.rating);
    if (sort.value === 'name') items.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = items.map(buildFoodCard).join('');
    resultsCount.innerHTML = `Showing <strong>${items.length}</strong> items`;
    noResults.classList.toggle('hidden', items.length !== 0);
    refreshAddButtons();
  }

  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  categoryPills.forEach(pill => pill.addEventListener('click', () => {
    categoryPills.forEach(item => item.classList.remove('active'));
    pill.classList.add('active');
    category = pill.dataset.category;
    render();
  }));
  vegOnly.addEventListener('click', () => {
    veg = !veg;
    vegOnly.setAttribute('aria-pressed', String(veg));
    vegOnly.style.background = veg ? '#2f5d50' : '';
    vegOnly.style.color = veg ? '#fff' : '';
    render();
  });
  popularOnly.addEventListener('click', () => {
    popular = !popular;
    popularOnly.setAttribute('aria-pressed', String(popular));
    popularOnly.style.background = popular ? '#2f5d50' : '';
    popularOnly.style.color = popular ? '#fff' : '';
    render();
  });
  document.getElementById('clearFiltersBtn')?.addEventListener('click', () => {
    search.value = '';
    sort.value = 'default';
    category = 'all';
    veg = popular = false;
    vegOnly.setAttribute('aria-pressed', 'false');
    popularOnly.setAttribute('aria-pressed', 'false');
    vegOnly.style.background = popularOnly.style.background = '';
    vegOnly.style.color = popularOnly.style.color = '';
    categoryPills.forEach(pill => pill.classList.toggle('active', pill.dataset.category === 'all'));
    render();
  });

  render();
});
