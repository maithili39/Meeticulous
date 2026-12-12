export function filterServices(services, { query = '', category = 'All services', price = 'any', sort = 'featured', savedOnly = false, saved = [] } = {}) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const results = services.filter(s => words.every(word => `${s.title} ${s.description} ${s.host} ${s.category}`.toLocaleLowerCase().includes(word)) && (category === 'All services' || s.category === category) && (price === 'any' || (price === 'free' ? s.price === 0 : s.price <= 1000)) && (!savedOnly || saved.includes(s.id)));
  if (sort === 'price-low') results.sort((a,b) => a.price-b.price);
  if (sort === 'price-high') results.sort((a,b) => b.price-a.price);
  return results;
}
