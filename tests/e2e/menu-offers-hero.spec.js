import {test,expect} from '@playwright/test';

test('menu paginates twelve products per page and keeps every item reachable',async({page})=>{
 await page.goto('/menu/');
 await expect(page.locator('.menu-section > .menu-grid')).toHaveCount(1);
 await expect(page.locator('.menu-grid > .menu-card')).toHaveCount(12);
 await expect(page.getByRole('navigation',{name:'Menu pagination'})).toContainText('Page 1 of 8');
 await expect(page.locator('.menu-grid > .menu-card').first().locator('h3 a')).toBeVisible();
 await page.getByRole('link',{name:'2',exact:true}).click();
 await expect(page).toHaveURL(/\/menu\/page\/2/);
 await expect(page.locator('.menu-grid > .menu-card')).toHaveCount(12);
 await expect(page.getByRole('navigation',{name:'Menu pagination'})).toContainText('Page 2 of 8');
 await page.goto('/menu/page/8/');
 await expect(page.locator('.menu-grid > .menu-card')).toHaveCount(11);
 await expect(page.getByRole('navigation',{name:'Menu pagination'})).toContainText('Page 8 of 8');
});
test('all menu pages stay price sorted and cover the 95-item catalogue exactly once',async({page})=>{
 const names=[];
 const prices=[];
 for(let number=1;number<=8;number++){
  await page.goto(number===1?'/menu/':'/menu/page/'+number+'/');
  const cards=page.locator('.menu-grid > .menu-card');
  await expect(cards).toHaveCount(number===8?11:12);
  const data=await cards.evaluateAll(nodes=>nodes.map(card=>({
   name:card.querySelector('h3')?.textContent?.trim(),
   price:Number(card.querySelector('.price-chip strong')?.textContent.split('–')[0].replace(/\D/g,'')||0)
  })));
  names.push(...data.map(item=>item.name));
  prices.push(...data.map(item=>item.price));
 }
 expect(names).toHaveLength(95);
 expect(new Set(names).size).toBe(95);
 expect(prices).toHaveLength(95);
 expect(prices).toEqual([...prices].sort((a,b)=>a-b));
 await page.goto('/menu/');
 await page.getByRole('button',{name:/Buckets/}).click();
 const filteredCards=page.locator('.menu-grid > .menu-card');
 await expect.poll(()=>filteredCards.count()).toBeGreaterThan(0);
 expect(await filteredCards.count()).toBeLessThanOrEqual(12);
 const filtered=await filteredCards.evaluateAll(cards=>cards.map(card=>Number(card.querySelector('.price-chip strong')?.textContent.split('–')[0].replace(/\D/g,'')||0)));
 expect(filtered).toEqual([...filtered].sort((a,b)=>a-b));
});
test('menu and offers use compact single-line page headings without disclaimers',async({page})=>{
 for(const route of ['/menu/','/offers/']){
  await page.setViewportSize({width:1440,height:900});
  await page.goto(route);
  const heading=page.locator('.catalogue-page>.section-heading h1');
  await expect(heading).toBeVisible();
  const dimensions=await heading.evaluate(node=>({height:node.getBoundingClientRect().height,lineHeight:parseFloat(getComputedStyle(node).lineHeight)}));
  expect(dimensions.height).toBeLessThanOrEqual(dimensions.lineHeight*1.25);
  const firstCard=page.locator('.menu-grid > .menu-card').first();
  await expect(firstCard).toBeVisible();
  await expect(page.locator('.catalogue-price-note,.catalogue-source-note')).toHaveCount(0);
  const resultBottom=await page.locator('.catalogue-result-bar').evaluate(node=>node.getBoundingClientRect().bottom);
  const gridTop=await firstCard.evaluate(node=>node.getBoundingClientRect().top);
  expect(gridTop-resultBottom).toBeLessThanOrEqual(40);
 }
});


test('menu and offers eyebrow, title and subheading are centred on the page',async({page})=>{
 for(const viewport of [{width:1440,height:900},{width:1024,height:900},{width:390,height:844},{width:320,height:740}]){
  await page.setViewportSize(viewport);
  for(const route of ['/menu/','/offers/']){
   await page.goto(route);
   const heading=page.locator('.catalogue-page>.section-heading');
   const parts=[heading.locator('.eyebrow'),heading.locator('h1'),heading.locator('.muted')];
   for(const part of parts){
    await expect(part).toBeVisible();
    const geometry=await part.evaluate(node=>{
     const rect=node.getBoundingClientRect();
     const parent=node.closest('.section-heading').getBoundingClientRect();
     return {center:rect.left+rect.width/2,parentCenter:parent.left+parent.width/2,align:getComputedStyle(node).textAlign};
    });
    expect(geometry.align).toBe('center');
    expect(Math.abs(geometry.center-geometry.parentCenter)).toBeLessThanOrEqual(3);
   }
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
  }
 }
});
test('menu and offers headings, subheadings and catalogue spacing stay compact',async({page})=>{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  await page.setViewportSize(viewport);
  for(const route of ['/menu/','/offers/']){
   await page.goto(route);
   const header=page.locator('.catalogue-page>.section-heading');
   const title=header.locator('h1');
   const subtitle=header.locator('.muted');
   await expect(title).toBeVisible();
   await expect(subtitle).toBeVisible();
   const metrics=await header.evaluate(node=>{
    const title=node.querySelector('h1'),sub=node.querySelector('.muted');
    const lineHeight=element=>parseFloat(getComputedStyle(element).lineHeight);
    return {
     height:node.getBoundingClientRect().height,
     minHeight:getComputedStyle(node).minHeight,
     titleHeight:title.getBoundingClientRect().height,
     titleLine:lineHeight(title),
     subtitleHeight:sub.getBoundingClientRect().height,
     subtitleLine:lineHeight(sub),
     titleWhiteSpace:getComputedStyle(title).whiteSpace,
     subtitleWhiteSpace:getComputedStyle(sub).whiteSpace
    };
   });
   expect(metrics.minHeight).toBe('0px');
   expect(metrics.height).toBeLessThan(110);
   expect(metrics.titleHeight).toBeLessThanOrEqual(metrics.titleLine*2);
   expect(metrics.subtitleHeight).toBeLessThanOrEqual(metrics.subtitleLine*2);
   expect(metrics.titleWhiteSpace==='normal'||metrics.titleWhiteSpace==='nowrap').toBe(true);
   expect(metrics.subtitleWhiteSpace==='normal'||metrics.subtitleWhiteSpace==='nowrap').toBe(true);
   expect(await title.evaluate(node=>getComputedStyle(node).textAlign)).toBe('center');
   expect(await subtitle.evaluate(node=>getComputedStyle(node).textAlign)).toBe('center');
   const grid=page.locator('.menu-grid').first();
   await expect(grid.locator('>.menu-card').first()).toBeVisible();
   const spacing=await grid.evaluate(node=>({
    rowGap:parseFloat(getComputedStyle(node).rowGap),
    sectionPadding:getComputedStyle(node.parentElement).paddingBlockStart
   }));
   expect(spacing.rowGap).toBeLessThanOrEqual(7);
   expect(spacing.sectionPadding).toBe('0px');
  }
 }
});

test('menu category and search state do not produce an accidental blank result',async({page})=>{
 await page.goto('/menu/?category=not-a-real-category');
 await expect(page.locator('.menu-grid > .menu-card')).toHaveCount(12);
 await page.getByRole('search').getByRole('searchbox').fill('a query with no matching menu item');
 await expect(page.getByRole('heading',{name:/Nothing matches/i})).toBeVisible();
 await expect(page.locator('.menu-section > .menu-grid')).toHaveCount(1);
 await page.getByRole('button',{name:/Reset filters/i}).click();
 await expect(page.locator('.menu-grid > .menu-card')).toHaveCount(12);
});

test('offers uses the same catalogue cards, filters and search as the menu',async({page})=>{
 await page.goto('/offers/');
 const cards=page.locator('.menu-grid > .menu-card');
 await expect(page.getByRole('navigation',{name:'Offer categories'})).toBeVisible();
 await expect(page.getByRole('search').getByRole('searchbox')).toBeVisible();
 await expect(page.locator('.menu-toolbar')).toHaveClass(/menu-toolbar/);
 await expect(page.getByRole('button',{name:/Buckets \(2\)/})).toBeVisible();
 await expect(cards).toHaveCount(5);
 for(const card of await cards.all()){
  await expect(card.locator('h3')).toBeVisible();
  await expect(card.locator('.menu-card-image img')).toHaveAttribute('src',/glovo\.dhmedia\.io/);
  await expect.poll(()=>card.locator('.menu-card-image img').evaluate(image=>image.complete&&image.naturalWidth>0)).toBe(true);
  await expect(card.locator('.price-chip strong')).toBeVisible();
  await expect(card.getByRole('link',{name:/View item/i})).toBeVisible();
 }
 await page.getByRole('button',{name:/Sharing \(3\)/}).click();
 await expect(cards).toHaveCount(3);
 await page.getByRole('search').getByRole('searchbox').fill('Kyamusa Bucket');
 await expect(cards).toHaveCount(1);
 await expect(cards.first().getByRole('heading',{name:'Kyamusa Bucket'})).toBeVisible();
});

test('hero automatically advances every five seconds without visible manual controls',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 const activeImage=page.locator('.hero-slideshow__slide--active img');
 const firstAlt=await activeImage.getAttribute('alt');
 await expect(activeImage).toBeVisible();
 await expect(page.locator('.hero-slideshow__control, .hero-slideshow__indicators, .hero-slideshow__indicator')).toHaveCount(0);
 await page.waitForTimeout(5200);
 const nextAlt=await activeImage.getAttribute('alt');
 expect(nextAlt).not.toBe(firstAlt);
});

test('menu toolbar scrolls its category rail without page overflow on mobile',async({browser})=>{
 const context=await browser.newContext({viewport:{width:375,height:812}});
 const page=await context.newPage();
 await page.goto('/menu/');
 const filters=page.locator('.menu-filters');
 await expect(filters).toBeVisible();
 await expect.poll(()=>filters.evaluate(node=>getComputedStyle(node).flexWrap)).toBe('nowrap');
 await expect.poll(()=>filters.evaluate(node=>getComputedStyle(node).overflowX)).toBe('auto');
 const search=page.getByRole('search').getByRole('searchbox');
 await expect(search).toBeVisible();
 const width=await page.locator('.menu-search-control').evaluate(node=>node.getBoundingClientRect().width);
 expect(width).toBeGreaterThan(300);
 const diagnostics=await page.evaluate(()=>Array.from(document.querySelectorAll('body *')).map(element=>{
  const rect=element.getBoundingClientRect(),style=getComputedStyle(element);
  return {tag:element.tagName,cls:typeof element.className==='string'?element.className:'',id:element.id,left:Math.round(rect.left),right:Math.round(rect.right),width:Math.round(rect.width),scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,overflowX:style.overflowX,minWidth:style.minWidth,position:style.position,whiteSpace:style.whiteSpace};
 }).filter(item=>item.right>innerWidth+1||item.left< -1&&item.width>innerWidth).sort((a,b)=>b.right-a.right).slice(0,35));
 console.log('MENU MOBILE OVERFLOW ELEMENTS',JSON.stringify(diagnostics));
 const documentWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
 expect(documentWidth).toBeLessThanOrEqual(375);
 const toolbarPosition=await page.locator('.menu-toolbar').evaluate(node=>getComputedStyle(node).position);
 expect(toolbarPosition).toBe('static');
 const dockPosition=await page.getByRole('navigation',{name:'Primary mobile navigation'}).evaluate(node=>getComputedStyle(node).position);
 expect(dockPosition).toBe('fixed');
 await context.close();
});

test('menu and offers search panels never stick over product images while scrolling',async({browser})=>{
 for(const width of [320,360,375,390,430,768,1024,1440]){
  const context=await browser.newContext({viewport:{width,height:900}});
  const page=await context.newPage();
  for(const route of ['/menu/','/offers/']){
   await page.goto(route);
   const toolbar=page.locator('.menu-toolbar');
   await expect(toolbar).toBeVisible();
   expect(await toolbar.evaluate(node=>getComputedStyle(node).position)).toBe('static');
   const before=await toolbar.evaluate(node=>node.getBoundingClientRect().top);
   await page.evaluate(()=>window.scrollTo(0,700));
   await expect.poll(()=>toolbar.evaluate(node=>node.getBoundingClientRect().top)).toBeLessThan(before);
   expect(await toolbar.evaluate(node=>getComputedStyle(node).position)).toBe('static');
   const scrollWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
   expect(scrollWidth).toBeLessThanOrEqual(width);
  }
  await context.close();
 }
});

test('menu toolbar keeps desktop search wide and filters wrapped',async({browser})=>{
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage();
 await page.goto('/menu/');
 const filters=page.locator('.menu-filters');
 await expect.poll(()=>filters.evaluate(node=>getComputedStyle(node).flexWrap)).toBe('wrap');
 const search=page.getByRole('search').getByRole('searchbox');
 await expect(search).toBeVisible();
 const width=await page.locator('.menu-search-control').evaluate(node=>node.getBoundingClientRect().width);
 expect(width).toBeGreaterThanOrEqual(320);
 const documentWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
 expect(documentWidth).toBeLessThanOrEqual(1440);
 await context.close();
});


test('homepage image contrast fades from the copy side instead of blackening the full photo',async({page})=>{
 await page.goto('/');
 const heroImage=page.locator('.hero-slideshow__slide--active img');
 await expect(heroImage).toBeVisible();
 await expect.poll(()=>heroImage.evaluate(image=>image.complete&&image.naturalWidth>0)).toBe(true);
 const background=await page.locator('.hero-slideshow__scrim').evaluate(node=>getComputedStyle(node).backgroundImage);
 expect(background).toContain('90deg');
 expect(background).not.toContain('0.6)');
});

test('menu and offers photos remain bright and fully loaded in dark mode',async({page})=>{
 for(const route of ['/menu/','/offers/']){
  await page.goto(route);
  const theme=page.locator('.theme-toggle');
  if(await theme.getAttribute('aria-pressed')!=='true')await theme.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  const photos=page.locator('.menu-card-image img');
  await expect(photos.first()).toBeVisible();
  await expect.poll(()=>photos.evaluateAll(images=>images.filter(image=>image.complete&&image.naturalWidth>0).length)).toBeGreaterThan(0);
  const imageStyle=await photos.first().evaluate(image=>{
   const style=getComputedStyle(image);
   return {mixBlendMode:style.mixBlendMode,filter:style.filter,opacity:style.opacity};
  });
  expect(imageStyle.mixBlendMode).toBe('normal');
  expect(imageStyle.filter).toBe('none');
  expect(imageStyle.opacity).toBe('1');
 }
});


test('selected pagination number stays aligned with every page link',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/menu/page/3/');
 const pagination=page.locator('.pagination-pages');
 const active=pagination.locator('[aria-current="page"]');
 await expect(active).toHaveText('3');
 const boxes=await pagination.locator(':scope > *').evaluateAll(nodes=>nodes.map(node=>{
  const rect=node.getBoundingClientRect();
  return {width:rect.width,height:rect.height,top:rect.top};
 }));
 expect(boxes.length).toBeGreaterThan(2);
 for(const box of boxes){
  expect(Math.abs(box.width-boxes[0].width)).toBeLessThanOrEqual(.5);
  expect(Math.abs(box.height-boxes[0].height)).toBeLessThanOrEqual(.5);
  expect(Math.abs(box.top-boxes[0].top)).toBeLessThanOrEqual(1);
 }
 const style=await active.evaluate(node=>({transform:getComputedStyle(node).transform,background:getComputedStyle(node).backgroundColor}));
 expect(style.transform).toBe('none');
 expect(style.background).not.toBe('rgba(0, 0, 0, 0)');
});

test('Sun and Moon theme control is compact, keyboard accessible and animated',async({page})=>{
 await page.goto('/');
 const theme=page.locator('.site-header .theme-toggle');
 await expect(theme).toBeVisible();
 await expect(theme).toHaveAttribute('aria-label',/Switch to (light|dark) theme/);
 const before=await theme.getAttribute('aria-pressed');
 const previousClass=await theme.getAttribute('class');
 await theme.click();
 await expect(theme).not.toHaveAttribute('aria-pressed',before);
 await expect(theme).toHaveClass(new RegExp(previousClass.includes('--dark')?'theme-toggle--light':'theme-toggle--dark'));
 const dimensions=await theme.evaluate(node=>{
  const rect=node.getBoundingClientRect();
  const sun=getComputedStyle(node.querySelector('.theme-toggle-sun'));
  const moon=getComputedStyle(node.querySelector('.theme-toggle-moon'));
  return {width:rect.width,height:rect.height,sunOpacity:sun.opacity,moonOpacity:moon.opacity};
 });
 expect(dimensions.width).toBeGreaterThanOrEqual(38);
 expect(dimensions.height).toBeGreaterThanOrEqual(38);
 await expect.poll(()=>theme.evaluate(node=>Math.max(
  Number.parseFloat(getComputedStyle(node.querySelector('.theme-toggle-sun')).opacity),
  Number.parseFloat(getComputedStyle(node.querySelector('.theme-toggle-moon')).opacity)
 ))).toBe(1);
});

test('homepage hero begins with its poster and does not fade through a grey blank frame',async({page})=>{
 await page.goto('/');
 const active=page.locator('.hero-slideshow__slide--active');
 const image=active.locator('img');
 await expect(image).toBeVisible();
 await expect.poll(()=>image.evaluate(node=>node.complete&&node.naturalWidth>0)).toBe(true);
 const state=await page.evaluate(()=>{
  const hero=document.querySelector('.hero-slideshow');
  const activeSlide=hero?.querySelector('.hero-slideshow__slide--active');
  const style=getComputedStyle(activeSlide);
  return {background:getComputedStyle(hero).backgroundImage,backgroundColor:getComputedStyle(hero).backgroundColor,animation:style.animationName,opacity:style.opacity,transitioning:hero.classList.contains('is-transitioning')};
 });
 expect(state.background).not.toBe('none');
 expect(state.backgroundColor).toBe('rgba(0, 0, 0, 0)');
 expect(state.animation).toBe('none');
 expect(state.opacity).toBe('1');
 expect(state.transitioning).toBe(false);
});

test('Menu and Offers use one continuous catalogue control row and identical card shells',async({page})=>{
 const snapshots=[];
 for(const route of ['/menu/','/offers/']){
  await page.goto(route);
  const toolbar=page.locator('.menu-toolbar');
  await expect(toolbar).toBeVisible();
  await expect(toolbar.locator('.menu-filters')).toBeVisible();
  await expect(toolbar.locator('.menu-search')).toBeVisible();
  const style=await toolbar.evaluate(node=>{
   const css=getComputedStyle(node);
   const rect=node.getBoundingClientRect();
   return {borderTop:css.borderTopWidth,borderLeft:css.borderLeftWidth,shadow:css.boxShadow,width:rect.width};
  });
  expect(style.borderTop).toBe('0px');
  expect(style.borderLeft).toBe('0px');
  expect(style.shadow).toBe('none');
  snapshots.push(style);
 }
 expect(snapshots[0].width).toBe(snapshots[1].width);
});
