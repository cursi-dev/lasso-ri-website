import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { load } from 'cheerio';
import { locales, pageKeys, pagePath } from '../../src/lib/site.mjs';

const root = new URL('../../dist/', import.meta.url);
const documentAt = async (route) =>
  load(
    await readFile(
      new URL(`${route.replace(/^\//, '')}index.html`, root),
      'utf8',
    ),
  );
for (const locale of locales) {
  for (const page of pageKeys) {
    const route = pagePath(locale, page);
    test(`${route}: metadata, translations, links and local assets`, async () => {
      const $ = await documentAt(route);
      assert.equal($('html').attr('lang'), locale);
      assert.equal($('h1').length, 1);
      assert.equal(
        $('header.site-header a[href="' + pagePath(locale, 'support') + '"]')
          .length,
        2,
      );
      assert.equal(
        $('footer a[href="' + pagePath(locale, 'contact') + '"]').length,
        1,
      );
      const allowed = ['support@lassori.app', 'team@lassori.app'];
      for (const email of allowed)
        assert.equal(
          $(`footer a[href="mailto:${email}"]`).text().trim(),
          email,
        );
      for (const link of $('a[href^="mailto:"]').toArray()) {
        const recipient = $(link).attr('href').slice(7);
        assert.ok(allowed.includes(recipient));
        if ($(link).text().includes('@'))
          assert.equal($(link).text().trim(), recipient);
      }
      if (page === 'support' || page === 'contact') {
        assert.equal(
          $('main a.button').attr('href'),
          'mailto:' + (page === 'support' ? allowed[0] : allowed[1]),
        );
        for (const email of allowed)
          assert.equal($(`main button[data-copy-email="${email}"]`).length, 1);
      }
      if (page === 'brand')
        assert.equal(
          $('main a[href^="mailto:"]').attr('href'),
          'mailto:team@lassori.app',
        );
      assert.equal($('main').length, 1);
      assert.match($('title').text(), /Lasso RI/);
      assert.ok($('meta[name="description"]').attr('content')?.length > 20);
      const canonical = $('link[rel="canonical"]').attr('href');
      const origin = new URL(canonical).origin;
      assert.equal(new URL(canonical).pathname, route);
      for (const alternate of locales)
        assert.equal(
          $(`link[hreflang="${alternate}"]`).attr('href'),
          origin + pagePath(alternate, page),
        );
      assert.equal(
        $('link[hreflang="x-default"]').attr('href'),
        origin + pagePath('pt-BR', page),
      );
      assert.equal(
        $('a[data-language]').attr('href'),
        pagePath(locale === 'en' ? 'pt-BR' : 'en', page),
      );
      assert.equal($('form, iframe, script:not([src])').length, 0);
      assert.doesNotMatch($('body').text(), /luneta|helloluneta/i);
      for (const element of $(
        'a[href], img[src], script[src], link[href], source[srcset]',
      ).toArray()) {
        const value =
          $(element).attr('href') ??
          $(element).attr('src') ??
          $(element).attr('srcset');
        if (!value || value.startsWith('mailto:')) continue;
        const url = new URL(value, origin + route);
        if (url.origin !== origin) continue;
        const path = url.pathname;
        await access(
          new URL(
            path.slice(1) + (path.endsWith('/') ? 'index.html' : ''),
            root,
          ),
        );
        if (url.hash) {
          const target = path.endsWith('/') ? await documentAt(path) : null;
          if (target)
            assert.equal(
              target(`[id="${decodeURIComponent(url.hash.slice(1))}"]`).length,
              1,
              value,
            );
        }
      }
    });
  }
}

test('robots matches HTML indexing state; sitemap includes all canonical pages and excludes 404', async () => {
  const $ = await documentAt('/');
  const index = $('meta[name="robots"]').attr('content') === 'index, follow';
  const robots = await readFile(new URL('robots.txt', root), 'utf8');
  assert.ok(robots.includes(index ? 'Allow: /' : 'Disallow: /'));
  const sitemap = await readFile(new URL('sitemap-0.xml', root), 'utf8');
  const origin = new URL($('link[rel="canonical"]').attr('href')).origin;
  for (const locale of locales)
    for (const key of pageKeys)
      assert.ok(
        sitemap.includes(`<loc>${origin}${pagePath(locale, key)}</loc>`),
      );
  assert.doesNotMatch(sitemap, /404/);
  const error = load(await readFile(new URL('404.html', root), 'utf8'));
  assert.equal(
    error('meta[name="robots"]').attr('content'),
    'noindex, nofollow',
  );
  assert.equal(error('link[rel="canonical"]').length, 0);
});

for (const locale of locales) {
  test(`${locale}: ecosystem availability, factual structured data and social images`, async () => {
    const $ = await documentAt(pagePath(locale));
    assert.equal($('html').attr('itemtype'), 'https://schema.org/WebSite');
    assert.equal($('meta[itemprop="inLanguage"]').attr('content'), locale);
    assert.equal(
      $('h1').text(),
      locale === 'pt-BR'
        ? 'A empresa além da cotação.'
        : 'The company beyond the stock price.',
    );
    const description =
      locale === 'pt-BR'
        ? 'O Lasso RI reúne comunicados, proventos e eventos por empresa. A prévia usa dados de exemplo.'
        : 'Lasso RI brings company filings, dividends and events together. The preview uses sample data.';
    const heroLead =
      locale === 'pt-BR'
        ? 'Comunicados oficiais, proventos e agenda de eventos organizados por empresa — com origem preservada e leitura calma, sem ruído de mercado.'
        : 'Official filings, distributions and event calendars organized by company — with sources preserved and a calm reading experience, without market noise.';
    assert.equal($('.hero-intro').text(), heroLead);
    for (const selector of [
      'meta[name="description"]',
      'meta[property="og:description"]',
      'meta[name="twitter:description"]',
    ]) {
      assert.equal($(selector).attr('content'), description);
    }
    assert.equal($('.product').length, 5);
    assert.equal($('.product .stage').length, 5);
    assert.equal($('.architecture-channels a').length, 6);
    assert.match(
      $('body').text(),
      locale === 'pt-BR'
        ? /Proveniência e Acompanhamento/
        : /Provenance & Monitoring/,
    );
    assert.doesNotMatch($('h2, .sec-num, .eyebrow').text(), /Intelligence/);
    assert.match(
      $('.demo-disclaimer').text(),
      locale === 'pt-BR'
        ? /Nenhum monitoramento foi configurado/
        : /No monitor has been configured/,
    );
    assert.equal(
      $('a[href*="apps.apple.com"],a[href*="api-key"],form,iframe').length,
      0,
    );
    assert.equal($('[style]').length, 0);
    assert.equal($('.hero-stage img').length, 4);
    assert.equal($('.signature-stage img').length, 6);
    for (const image of $(
      'meta[property="og:image"],meta[name="twitter:image"]',
    ).toArray()) {
      const url = new URL($(image).attr('content'));
      const bytes = await readFile(new URL(url.pathname.slice(1), root));
      assert.ok(bytes.length > 1000);
      assert.equal(bytes.readUInt32BE(16), 1200);
      assert.equal(bytes.readUInt32BE(20), 630);
    }
    assert.equal(
      $('meta[property="og:image:alt"]').attr('content'),
      $('h1').text(),
    );
  });
}
