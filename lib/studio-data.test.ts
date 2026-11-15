import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  OFFICIAL_WHATSAPP_URL,
  NAV_ITEMS,
  HERO_STATS,
  PROGRAMS,
  DIFERENCIAIS,
  TESTIMONIALS,
  CONTACT_INFO,
  buildWhatsAppUrl,
  filterProgramsByCategory,
} from './studio-data';

test('OFFICIAL_WHATSAPP_URL matches exact official conversion link', () => {
  assert.equal(
    OFFICIAL_WHATSAPP_URL,
    'https://wa.me/5561998196191?text=Ol%C3%A1%20Marco%20Lopes!%20Quero%20agendar%20minha%20Aula%20Experimental.'
  );
  assert.equal(buildWhatsAppUrl(), OFFICIAL_WHATSAPP_URL);
  assert.equal(buildWhatsAppUrl('   '), OFFICIAL_WHATSAPP_URL);
});

test('filterProgramsByCategory returns all 4 programs by default and filters accurately', () => {
  assert.equal(filterProgramsByCategory(PROGRAMS, 'todos').length, 4);
  assert.equal(filterProgramsByCategory(PROGRAMS, '').length, 4);
  const hipertrofia = filterProgramsByCategory(PROGRAMS, 'hipertrofia');
  assert.equal(hipertrofia.length, 1);
  assert.equal(hipertrofia[0].title, 'Força & Hipertrofia');
});

test('all required sections data and copy match the specification', () => {
  assert.equal(NAV_ITEMS.length, 5);
  assert.equal(HERO_STATS.length, 3);
  assert.equal(PROGRAMS.length, 4);
  assert.equal(DIFERENCIAIS.length, 3);
  assert.equal(TESTIMONIALS.length, 3);
  assert.equal(CONTACT_INFO.cref, 'CREF 014194/GO');
  assert.equal(CONTACT_INFO.phoneDisplay, '(61) 99819-6191');
});

test('standalone index.html is 100% complete and contains zero <form> or <input> tags', () => {
  const htmlPath = path.join(process.cwd(), 'index.html');
  const html = fs.readFileSync(htmlPath, 'utf8').trim();

  assert.equal(html.startsWith('<!DOCTYPE html>'), true);
  assert.equal(html.endsWith('</html>'), true);
  assert.equal(/<form\b/i.test(html), false, 'index.html must not contain <form>');
  assert.equal(/<input\b/i.test(html), false, 'index.html must not contain <input>');
  assert.equal(html.includes(OFFICIAL_WHATSAPP_URL), true);
  assert.equal(html.includes('CREF 014194/GO'), true);
  assert.equal(html.includes('Força &amp; Hipertrofia'), true);
  assert.equal(html.includes('Programa 60+'), true);
  assert.equal(html.includes('DIFERENCIAL ÚNICO'), true);
  assert.equal(html.includes('App do Aluno'), true);
  assert.equal(html.includes('Resultados Reais'), true);
});
