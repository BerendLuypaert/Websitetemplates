#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import {createProject, renderStaticSite} from '@openstarter/template-engine';

const args = process.argv.slice(2);
const command = args[0];
const target = args[1] || './openstarter-site';
const templateId = args[args.indexOf('--template') + 1] || 'custom';

if (command !== 'init') {
  console.log('Usage: openstarter init <directory> [--template <id>]');
  process.exit(command ? 1 : 0);
}

const template = {id: templateId, name: 'Mijn onderneming', tagline: 'Werk dat blijft.', services: ['Advies', 'Uitvoering', 'Nazorg']};
const project = createProject(template, {description: 'Vervang deze voorbeeldtekst door je eigen verhaal.'});
const output = path.resolve(target);
await fs.mkdir(output, {recursive: true});
await fs.writeFile(path.join(output, 'index.html'), renderStaticSite(project, template));
await fs.writeFile(path.join(output, 'openstarter.project.json'), JSON.stringify(project, null, 2));
console.log(`Created ${output}`);
