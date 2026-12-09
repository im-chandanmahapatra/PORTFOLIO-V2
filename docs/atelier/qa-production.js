async page => {
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/');await page.waitForFunction(()=>document.documentElement.dataset.atelierReady==='true');
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:1440,height:1000});
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).map(i=>{i.loading='eager';return i.decode().catch(()=>{});}));});
 await page.screenshot({path:'output/playwright/after-desktop.png',fullPage:true});
 for(const selector of ['.hero','.world','#work','#lab','#about','#capabilities','#contact']){await page.locator(selector).screenshot({path:'output/playwright/section-'+selector.replace(/[.#]/g,'')+'.png'});}
 await page.setViewportSize({width:390,height:844});await page.evaluate(()=>scrollTo(0,0));
 await page.evaluate(async()=>{await Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{})));});
 await page.screenshot({path:'output/playwright/after-mobile.png',fullPage:true});
 const images=await page.locator('img').evaluateAll(imgs=>imgs.map(i=>({src:i.currentSrc,ok:i.complete&&i.naturalWidth>0})));
 const fontCheck=await page.evaluate(()=>({serif:document.fonts.check('16px "Instrument Serif"'),body:document.fonts.check('16px "Manrope Variable"'),mono:document.fonts.check('16px "IBM Plex Mono"')}));
 await page.goto('http://127.0.0.1:4173/work/harvestiq');await page.locator('h1').waitFor();await page.screenshot({path:'output/playwright/case-harvestiq.png',fullPage:true});
 await page.goto('http://127.0.0.1:4173/research/forecasting');await page.locator('h1').waitFor();await page.screenshot({path:'output/playwright/research-forecasting.png',fullPage:true});
 await page.goto('http://127.0.0.1:4173/');await page.waitForFunction(()=>document.documentElement.dataset.atelierReady==='true');
 await page.emulateMedia({reducedMotion:'no-preference'});
 return {images,fontCheck,errors,productionTitle:await page.title()};
}
