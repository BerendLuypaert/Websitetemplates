export const ENGINE_VERSION = '0.1.0';

export function createProject(template, overrides = {}) {
  if (!template || typeof template !== 'object' || !template.id) throw new TypeError('A template with an id is required');
  return {
    schemaVersion: 1,
    templateId: template.id,
    company: template.name || 'Mijn onderneming',
    tagline: template.tagline || 'Werk dat blijft.',
    description: template.description || '',
    services: Array.isArray(template.services) ? template.services.map(name => ({name, description: ''})) : [],
    ...overrides
  };
}

export function validateProject(project) {
  const errors = [];
  if (!project || typeof project !== 'object') errors.push('Project must be an object');
  if (!project?.templateId) errors.push('templateId is required');
  if (!project?.company) errors.push('company is required');
  if (!Array.isArray(project?.services)) errors.push('services must be an array');
  return {valid: errors.length === 0, errors};
}

export function renderStaticSite(project, template = {}) {
  const title = escapeHtml(project.company || template.name || 'OpenStarter site');
  const tagline = escapeHtml(project.tagline || template.tagline || 'Werk dat blijft.');
  const description = escapeHtml(project.description || 'Een zelfstandige website, gemaakt met OpenStarter.');
  const services = (project.services || []).map(service => `<article class="card"><h3>${escapeHtml(service.name)}</h3><p>${escapeHtml(service.description || '')}</p></article>`).join('');
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${description}"><title>${title} — ${tagline}</title></head><body><main><header><p>OpenStarter template</p><h1>${tagline}</h1><p>${description}</p></header><section><h2>Diensten</h2><div class="grid">${services}</div></section></main></body></html>`;
}

export function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char])); }
