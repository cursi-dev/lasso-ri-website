import { readFile } from 'node:fs/promises';
const { tokens } = JSON.parse(
  await readFile(new URL('../src/design/tokens.json', import.meta.url), 'utf8'),
);
const icon = (
  await readFile(
    new URL('../public/assets/lasso-icon-dark.png', import.meta.url),
  )
).toString('base64');
const playfair = (
  await readFile(
    new URL('../public/fonts/playfair-display-latin.woff2', import.meta.url),
  )
).toString('base64');
const inter = (
  await readFile(new URL('../public/fonts/inter-latin.woff2', import.meta.url))
).toString('base64');
import { chromium } from '@playwright/test';
const browser = await chromium.launch();
try {
  const p = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  for (const [locale, title, description] of [
    ['pt', 'A empresa além<br>da cotação.', 'Relações com Investidores · B3'],
    ['en', 'The company beyond<br>the stock price.', 'Investor Relations · B3'],
  ]) {
    await p.setContent(
      `<html><style>
        @font-face{font-family:'Playfair Display';src:url(data:font/woff2;base64,${playfair}) format('woff2');font-weight:400 900;font-style:normal}
        @font-face{font-family:'Inter';src:url(data:font/woff2;base64,${inter}) format('woff2');font-weight:100 900;font-style:normal}
        *{box-sizing:border-box}
        body{margin:0;background:${tokens.backgroundPrimary.light};color:${tokens.textPrimary.light};font-family:Inter,sans-serif;padding:60px 72px}
        .brand{font-family:'Playfair Display',serif;font-size:32px;font-weight:600;letter-spacing:-0.4px}
        .brand span{color:${tokens.textLink.light}}
        p{font-size:18px;color:${tokens.textOrange.light};margin:42px 0 24px;letter-spacing:.08em;text-transform:uppercase;font-size:14px}
        h1{font-family:'Playfair Display',serif;font-size:72px;line-height:1.05;letter-spacing:-1.6px;margin:0;font-weight:600}
        .line{height:1px;background:${tokens.borderSubtle.light};margin-top:48px}
        .bottom{display:flex;justify-content:space-between;font-size:15px;color:${tokens.textSecondary.light};margin-top:24px}
        .icon{position:absolute;left:896px;top:92px;width:232px;border-radius:22.37%}
      </style><body>
        <div class='brand'>Lasso <span>RI</span></div>
        <p>${description}</p>
        <h1>${title}</h1>
        <div class='line'></div>
        <div class='bottom'><span>Apple Apps / Core & API / MCP / Monitoring / Web</span><span>lassori.app</span></div>
        <img class='icon' alt='' src='data:image/png;base64,${icon}'>
      </body></html>`,
    );
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `public/assets/og-${locale}.png` });
  }
} finally {
  await browser.close();
}
