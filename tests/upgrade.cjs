// Run in a disposable browser context. No existing browser profile is opened.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const { readFileSync } = require('node:fs')
const { resolve } = require('node:path')
const root = resolve(__dirname, '..')
const url = 'https://ev-note.test/'
const releases = [
  '10ef7010d7dbcdbb55f872aab6ad78a2e0d38cb3',
  '6c56647b1b7262a25f96d6e9849a8cad754c1e5f'
]

async function downloadBackup(page) {
  await page.getByRole('button', { name:'保存・使い方', exact:true }).click()
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name:'全データを書き出す', exact:true }).click()
  return readFileSync(await (await download).path(), 'utf8')
}
async function check(browser, before, name) {
  const context = await browser.newContext({ viewport:{ width:360, height:740 } })
  try {
    const page = await context.newPage()
    let html = before
    await page.route(url, route => route.fulfill({ contentType:'text/html; charset=utf-8', body:html }))
    await page.goto(url)
    await page.locator('#fav').waitFor()
    const oldTotals = await page.evaluate(async () => {
      for (let id=0; id<7; id++) {
        const m = { id, name:'同名の個体', party:id<6, active:id===0,
          item:id===0?1:id===1?2:0, pk:id===0, out:id===3 }
        meta.mons.push(m)
        record('set', id===0?[252,200,0,0,0,47]:zero(), [m])
      }
      pin(24)
      const battle = record('battle',18,party())
      record('vit',0,[meta.mons[1]])
      cancelOp(battle.i)
      cancelOp(battle.i)
      await queue
      return structuredClone(totals)
    })
    const backup = await downloadBackup(page)
    html = readFileSync(resolve(root,'index.html'),'utf8')
    await page.reload()
    await page.locator('#fav').waitFor()
    assert.deepEqual(await page.evaluate(() => totals), oldTotals)
    assert.equal(await downloadBackup(page), backup, 'opening the update changed the backup')
    await page.getByRole('button',{name:'撃破を記録',exact:true}).click()
    await page.locator('#foe18').click()
    await page.evaluate(() => queue)
    await page.reload()
    await page.locator('#fav').waitFor()
    const next = JSON.parse(await downloadBackup(page))
    const old = JSON.parse(backup)
    assert.deepEqual(next.log.slice(0,-1), old.log)
    assert.equal(next.log.length, old.log.length+1)
    assert.deepEqual(next.meta.mons, old.meta.mons)
    assert.deepEqual(next.meta.pins, old.meta.pins)
    console.log(name+' → current: backup, replay, append and reload OK')
  } finally { await context.close() }
}

;(async () => {
  const browser = await chromium.launch(process.env.UI_BROWSER_CHANNEL?{channel:process.env.UI_BROWSER_CHANNEL}:{})
  try {
    const files=process.argv.slice(2)
    if (files.length) {
      for(const file of files) await check(browser,readFileSync(file,'utf8'),file)
    } else {
      for(const rev of releases) await check(browser,execFileSync('git',['show',rev+':index.html'],{cwd:root,encoding:'utf8'}),rev.slice(0,7))
    }
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
