function normalize(text) {
  return text.toLowerCase().replace(/\s+/g, "");
}

export function filterCommands(items, query) {
  const term = normalize(query);
  if (!term) return items;
  return items.filter(({ tag, title, keywords = "" }) =>
    normalize(`${tag} ${title} ${keywords}`).includes(term)
  );
}
