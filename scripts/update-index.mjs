// Refresh index.json for the released version.
// Run from the repository root after publishing the version to npm
// (the release workflow runs it on every v* tag push).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const repoUrl = pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '');
const zh = JSON.parse(readFileSync('locale/zh.json', 'utf8')).meta;
const en = JSON.parse(readFileSync('locale/en.json', 'utf8')).meta;
const icon = 'data:image/svg+xml;base64,' + readFileSync('icon.svg').toString('base64');

// npm 来源：marketInstallTarget 生成 `name@version`，已安装页可以一键更新。
const entry = {
  version: pkg.version,
  publishTimestamp: Math.floor(Date.now() / 1000),
  source: { type: 'npm' },
  ...(pkg.engines?.dsh ? { engines: { dsh: pkg.engines.dsh } } : {}),
};

const index = existsSync('index.json')
  ? JSON.parse(readFileSync('index.json', 'utf8'))
  : { format: 1, title: { en: 'ZiO DSH plugins', zh: 'ZiO 的 DSH 小插件' }, plugins: [] };

// 同一个仓库只占一条插件记录；包名改过时沿用旧记录并清掉旧名字下的版本。
let plugin = index.plugins.find(item => item.name === pkg.name)
  ?? index.plugins.find(item => item.repository?.url === repoUrl);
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
if (plugin.name !== pkg.name) {
  console.log(`rename plugin entry: ${plugin.name} -> ${pkg.name}`);
  plugin.name = pkg.name;
  plugin.versions = [];
}
plugin.title = { en: en.title, zh: zh.title };
plugin.description = { en: en.description, zh: zh.description };
plugin.icon = icon;
plugin.versions = [...plugin.versions.filter(v => v.version !== entry.version), entry]
  .sort((a, b) => b.publishTimestamp - a.publishTimestamp);

writeFileSync('index.json', JSON.stringify(index, null, 2) + '\n');
console.log(`index.json: ${pkg.name}@${pkg.version} (npm)`);
