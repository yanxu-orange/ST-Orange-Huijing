// Also serialized into standalone status cards. Keep both functions self-contained.
globalThis.huijingFontStylesheet=(()=>{
 function normalizeFontStylesheet(url,family){
  const invalid=()=>{throw Error('请填写公开的 HTTPS 字体样式表链接。')};
  if(typeof url!=='string'||url.length>2048||!/^https:\/\/[^/?#\s]+/i.test(url.trim())||/[\x00-\x1f\x7f<>\\]|%0[ad]/i.test(url))invalid();
  let u;
  try{u=new URL(url.trim())}catch{invalid()}
  const host=u.hostname.toLowerCase().replace(/\.$/,'');
  const privateHost=host.startsWith('[')?!/^\[[23][a-f0-9]{3}:/i.test(host):
   !host.includes('.')||/\.(localhost|local|internal)$/.test(host)||/^(?:0|10|127|169\.254|192\.168|172\.(?:1[6-9]|2\d|3[01]))\./.test(host);
  if(u.protocol!=='https:'||u.username||u.password||u.href.includes('#')||privateHost||/^\/scripts\/extensions\//i.test(u.pathname))invalid();
  if(typeof family!=='string'||!family.trim()||family.trim().length>120||/[\x00-\x1f\x7f<>;{}@\\]|\/\*/.test(family))throw Error('请填写样式表中的字体名。');
  return {url:u.href,family:family.trim()};
 }
 async function loadFontStylesheet(document,url,family,alias){
  const spec=normalizeFontStylesheet(url,family),view=document.defaultView;
  const cache=document.__huijingFontSheets??=new Map();
  const key=spec.url;
  if(!cache.has(key)){
   const pending=(async()=>{
    const response=await view.fetch(key,{credentials:'omit',referrerPolicy:'no-referrer',signal:view.AbortSignal.timeout(18000)});
    if(!response.ok)throw Error('字体样式表加载失败。');
    const base=normalizeFontStylesheet(response.url||key,spec.family).url;
    const text=await response.text();
    if(text.length>4000000)throw Error('字体样式表过大。');
    // Detached sheet: @import and non-font rules never apply to the workbench.
    const sheet=new view.CSSStyleSheet();
    sheet.replaceSync(text);
    const records=[];
    const unquote=s=>s.replace(/^(['"])(.*)\1$/,'$2').replace(/\\(["'\\])/g,'$1');
    for(const rule of sheet.cssRules){
     if(rule.type!==view.CSSRule.FONT_FACE_RULE)continue;
     const prop=name=>rule.style.getPropertyValue(name).trim();
     const name=unquote(prop('font-family'));
     let found=false,invalid=false;
     const src=prop('src').replace(/url\("(?:[^"\\]|\\.)*"\)/gi,raw=>{
      try{
       const resolved=new URL(unquote(raw.slice(4,-1)),base).href;
       const link=normalizeFontStylesheet(resolved,name).url;
       found=true;
       return 'url('+JSON.stringify(link)+')';
      }catch{
       // Do not discard other families or valid Unicode ranges in the same sheet.
       invalid=true;
       return '';
      }
     });
     if(invalid||!found||/[{};<>]|\/\*/.test(src))continue;
     const descriptors=['font-weight','font-style','font-stretch','unicode-range'].map(k=>[k,prop(k)])
      .filter(([,v])=>v&&/^[a-z0-9+, .%?-]+$/i.test(v)).map(([k,v])=>k+':'+v+';').join('');
     records.push({name,src,descriptors});
    }
    return records;
   })();
   cache.set(key,pending);
   pending.catch(()=>cache.delete(key));
  }
  const rules=(await cache.get(key)).filter(row=>row.name.toLowerCase()===spec.family.toLowerCase());
  if(!rules.length)throw Error('样式表中没有找到该字体的 HTTPS 字体文件。');
  return rules.map(row=>'@font-face{font-family:'+JSON.stringify(alias)+';src:'+row.src+';'+row.descriptors+'font-display:swap}').join('\n');
 }
 return {normalizeFontStylesheet,loadFontStylesheet};
})();
