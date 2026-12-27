// Refresh index.json for the version tag that triggered this run.
// Run from the repository root; GITHUB_SHA is the tag's commit.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const repoUrl = pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '');
const commit = process.env.GITHUB_SHA ?? '';
if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error('GITHUB_SHA must be a 40-character commit');
const zh = JSON.parse(readFileSync('locale/zh.json', 'utf8')).meta;
const en = JSON.parse(readFileSync('locale/en.json', 'utf8')).meta;
const icon = 'data:image/svg+xml;base64,' + readFileSync('icon.svg').toString('base64');

const entry = {
  version: pkg.version,
  publishTimestamp: Math.floor(Date.now() / 1000),
  source: { type: 'git', url: repoUrl, commit },
  ...(pkg.engines?.dsh ? { engines: { dsh: pkg.engines.dsh } } : {}),
};

const index = existsSync('index.json')
  ? JSON.parse(readFileSync('index.json', 'utf8'))
  : { format: 1, title: { en: 'ZiO DSH plugins', zh: 'ZiO 的 DSH 小插件' }, plugins: [] };

let plugin = index.plugins.find(item => item.name === pkg.name);
if (!plugin) {
  plugin = {
    name: pkg.name,
    author: 'ZiOstudio',
    homepage: 'https://github.com/ZiOstudio/dsh-timeline-dock-autofade#readme',
    repository: { url: repoUrl },
    versions: [],
  };
  index.plugins.push(plugin);
}
plugin.title = { en: en.title, zh: zh.title };
plugin.description = { en: en.description, zh: zh.description };
plugin.icon = icon;
plugin.versions = [...plugin.versions.filter(v => v.version !== entry.version), entry]
  .sort((a, b) => b.publishTimestamp - a.publishTimestamp);

writeFileSync('index.json', JSON.stringify(index, null, 2) + '\n');
console.log(`index.json: ${pkg.name}@${pkg.version} -> ${commit.slice(0, 7)}`);
