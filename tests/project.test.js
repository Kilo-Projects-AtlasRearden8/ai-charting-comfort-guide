import { test } from 'node:test';
import * as fs from 'node:fs';
import * as path from 'node:path';

const root = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

test('README.md has a Usage section with copy-paste commands', (t) => {
  const readme = read('README.md');
  t.assert.ok(readme.includes('## Usage'), 'README must have a Usage section');
  t.assert.ok(readme.includes('```'), 'Usage section must contain copy-paste code blocks');
});

test('LICENSE contains the exact Asdale Dynamics copyright line', (t) => {
  const license = read('LICENSE');
  t.assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE must contain the exact copyright line');
});

test('README credits Asdale Dynamics, LLC', (t) => {
  const readme = read('README.md');
  t.assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README must credit Asdale Dynamics, LLC');
});

test('docs contains at least 3 Markdown files', (t) => {
  const docs = fs.readdirSync(path.join(root, 'docs')).filter((f) => f.endsWith('.md'));
  t.assert.ok(docs.length >= 3, `expected at least 3 docs, found ${docs.length}`);
});

test('docs contain at least 3000 words total', (t) => {
  const docs = fs.readdirSync(path.join(root, 'docs')).filter((f) => f.endsWith('.md'));
  let total = 0;
  for (const file of docs) {
    const text = read(`docs/${file}`);
    total += text.split(/\s+/).filter((w) => w.length > 0).length;
  }
  t.assert.ok(total >= 3000, `expected at least 3000 words across docs, found ${total}`);
});

test('site contains index.html', (t) => {
  t.assert.ok(exists('site/index.html'), 'site/index.html must exist');
});

test('all site HTML pages link locally to one another', (t) => {
  const pages = fs.readdirSync(path.join(root, 'site')).filter((f) => f.endsWith('.html'));
  t.assert.ok(pages.length >= 3, `expected at least 3 HTML pages, found ${pages.length}`);
  for (const page of pages) {
    const html = read(`site/${page}`);
    for (const other of pages) {
      if (other !== page) {
        t.assert.ok(html.includes(`href="${other}"`), `${page} must link to ${other}`);
      }
    }
    t.assert.ok(html.includes('assets/css/style.css'), `${page} must link to local CSS`);
  }
});

test('CSS and JS assets exist', (t) => {
  t.assert.ok(exists('site/assets/css/style.css'), 'site/assets/css/style.css must exist');
  t.assert.ok(exists('site/assets/js/main.js'), 'site/assets/js/main.js must exist');
});

test('no stub, TODO, or placeholder content in project files', (t) => {
  const files = [];
  function collect(dir) {
    for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) collect(full);
      else if (entry.name.endsWith('.md') || entry.name.endsWith('.html') || entry.name.endsWith('.css') || entry.name.endsWith('.js')) {
        files.push(full);
      }
    }
  }
  collect('docs');
  collect('site');
  files.push('README.md');
  const forbidden = ['TODO', 'FIXME', 'placeholder', 'Lorem ipsum', 'coming soon', 'stub'];
  for (const file of files) {
    const text = read(file);
    for (const word of forbidden) {
      t.assert.ok(!text.toLowerCase().includes(word.toLowerCase()), `${file} contains forbidden placeholder text: ${word}`);
    }
  }
});

test('every docs file has an H1 heading', (t) => {
  const docs = fs.readdirSync(path.join(root, 'docs')).filter((f) => f.endsWith('.md'));
  for (const file of docs) {
    const text = read(`docs/${file}`);
    t.assert.ok(/^# /.test(text), `${file} must start with an H1 heading`);
  }
});

test('every site HTML page has valid document structure', (t) => {
  const pages = fs.readdirSync(path.join(root, 'site')).filter((f) => f.endsWith('.html'));
  for (const page of pages) {
    const html = read(`site/${page}`);
    t.assert.ok(html.includes('<!DOCTYPE html>'), `${page} must have DOCTYPE`);
    t.assert.ok(html.includes('<html'), `${page} must have <html>`);
    t.assert.ok(html.includes('<head'), `${page} must have <head>`);
    t.assert.ok(html.includes('<body'), `${page} must have <body>`);
    t.assert.ok(html.includes('</body>'), `${page} must close </body>`);
    t.assert.ok(html.includes('</html>'), `${page} must close </html>`);
  }
});

test('CSS contains a print media query for printable templates', (t) => {
  const css = read('site/assets/css/style.css');
  t.assert.ok(css.includes('@media print'), 'CSS must include @media print for printable templates');
});

