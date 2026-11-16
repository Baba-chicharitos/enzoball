import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'

// Read-only public-page QA against the explicitly supplied local server.
const base = process.env.PREVIEW_URL || 'http://localhost:3333'
if (!['localhost','127.0.0.1'].includes(new URL(base).hostname)) throw new Error('Prévisualisation locale uniquement')
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome', headless: true })
await mkdir('test-results', { recursive: true })
try {
  const errors = []
  const page = await browser.newPage()
  page.on('pageerror', error => { errors.push(error.message); console.error('Erreur navigateur:',error.message) })
  for (const width of [360,390,430,768,1280]) {
    await page.setViewportSize({ width, height: 900 })
    const response = await page.goto(base, { waitUntil: 'networkidle' })
    assert.equal(response.status(),200)
    assert.match(await page.locator('h1').innerText(), /PASSE AU\s+NIVEAU\s+SUPÉRIEUR\./)
    const dimensions = await page.evaluate(() => ({ scroll:document.documentElement.scrollWidth, client:document.documentElement.clientWidth }))
    assert.ok(dimensions.scroll <= dimensions.client, `Débordement à ${width}px: ${JSON.stringify(dimensions)}`)
    assert.equal(await page.locator('.article-card').count(),5)
    await page.screenshot({ path: `test-results/home-${width}.png`, fullPage:true })
    console.log(`Accueil ${width}px : OK`)
  }
  await page.setViewportSize({width:390,height:844})
  await page.goto(base,{waitUntil:'networkidle'})
  await page.locator('.articles-rail').focus()
  await page.keyboard.press('ArrowRight')
  await page.waitForFunction(()=>document.querySelector('.articles-rail').scrollLeft>0)
  await page.getByRole('button',{name:'Article 5 : En savoir plus',exact:true}).click()
  await page.waitForFunction(()=>document.querySelectorAll('.rail-dots button')[4].getAttribute('aria-current')==='true')
  await page.getByRole('button',{name:'Ouvrir le menu'}).click()
  console.log('État menu:',await page.getByRole('button',{name:/le menu/}).getAttribute('aria-expanded'))
  await page.locator('#mobile-menu').getByRole('link',{name:'La méthode'}).click()
  await page.waitForURL('**/methode')
  assert.match(await page.locator('h1').innerText(),/intention/)
  for (const path of ['/enzo','/seances','/reserver','/contact','/faq','/connexion','/inscription','/mot-de-passe-oublie','/mentions-legales','/confidentialite','/cgv']) {
    const response=await page.goto(base+path,{waitUntil:'networkidle'})
    assert.equal(response.status(),200,path)
    assert.ok(await page.locator('h1').count(),path)
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)
    assert.equal(overflow,false,path)
  }
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto(base,{waitUntil:'networkidle'})
  await page.getByRole('button',{name:'Faire rebondir le ballon'}).click()
  const animation=await page.locator('.brand-ball').evaluate(el=>getComputedStyle(el).animationName)
  assert.equal(animation,'none')
  assert.deepEqual(errors,[])
  console.log('Navigation, pages publiques, reduced motion et erreurs navigateur : OK')
} finally {
  await browser.close()
}
