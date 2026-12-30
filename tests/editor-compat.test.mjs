import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readWorkFile,writeWorkFile} from '../work-model.mjs';
import {chapterWork} from '../maiden-chapters.mjs';
import {musicPlacement,musicCss,readMusic} from '../theme-music.mjs';
import {readWallpaperWeather,wallpaperWeatherToken} from '../wallpaper-weather.mjs';

function roundTrip(source,version) {
  const original=readWorkFile(source);
  const output=writeWorkFile(original);
  assert.equal(JSON.parse(output).version,version);
  assert.deepEqual(readWorkFile(output),original);
  return original.overrides;
}

for (const device of ['pc','mobile']) {
  test('spring collection '+device+' example round-trips and matches the final lesson',async t=>{
    const file=new URL('../builtin/maiden-'+device+'.huijing.json',import.meta.url);
    const data=JSON.parse(readFileSync(file,'utf8'));
    assert.equal(data.name,'少女之书 · 春日藏书 · '+(device==='pc'?'PC':'手机'));
    const overrides=roundTrip(JSON.stringify(data),data.version);
    assert.ok(overrides.messageGrid.art.startsWith('data:image/png;base64,'));
    t.mock.method(globalThis,'fetch',async url=>{
      assert.equal(url.href,file.href);
      return Response.json(data);
    });
    const lesson=await chapterWork({overrides:{}},device==='mobile','finish');
    assert.deepEqual(lesson.overrides,overrides);
  });
}

for (const [version,overrides] of [[107,{themeScrollbars:'hide'}],[111,{bodyPanel:{enabled:true,opacity:60}}]]) {
  test('published v'+version+' work keeps its settings and version',()=>{
    const file={format:'huijing-work',name:'兼容测试',version,overrides};
    assert.deepEqual(roundTrip(JSON.stringify(file),version),overrides);
    assert.throws(()=>readWorkFile(JSON.stringify({...file,version:version-1})));
  });
}

test('exported topbar music uses the plugin dock and floats while the island is enabled',()=>{
  const music={audioSkin:'plain',place:'topbar'};
  for(const enabled of [true,false]){
    const island={enabled};
    assert.equal(musicPlacement(music,island).place,enabled?'float':'topbar');
    const parsed=readMusic(musicCss(music,island).match(/--huijing-theme-music:("[^"]+")/)[1]);
    assert.equal(parsed.place,'float');
    assert.equal(parsed.dock,enabled?undefined:'topbar');
    assert.equal(music.place,'topbar');
  }
});

test('the plugin can read authored petals and local snow markers without mixing their options',()=>{
  for(const settings of [{kind:'petals',flowerMode:'small',opacity:40,outline:false,colors:['#abc123','#d0ab12']},{kind:'snow',style:'B'}]){
    const weather={...settings,density:50,speed:100};
    const token=wallpaperWeatherToken(weather,'chat').match(/"[^"]+"/)[0];
    assert.deepEqual(readWallpaperWeather(token),{weather,layer:'chat'});
  }
  assert.equal(readWallpaperWeather('"petals:50:100:chat:B"'),null);
});

test('plugin editor imports resolve without website bundles',async()=>{
  assert.equal(typeof (await import('../pc-workbench.mjs')).installPcWorkbench,'function');
});

test('test.75 v78 authored dock migrates to the editable topbar without changing theme tokens',()=>{
  const music={audioSkin:'plain',audioMode:'decor',place:'float',dock:'topbar'};
  const legacy={format:'huijing-work',name:'旧版顶栏',version:78,overrides:{music}};
  const work=readWorkFile(JSON.stringify(legacy));
  const expected={audioSkin:'plain',audioMode:'decor',place:'topbar'};
  assert.deepEqual(work.overrides.music,expected);
  assert.deepEqual(roundTrip(writeWorkFile(work),91).music,expected);
  assert.deepEqual(readMusic('"'+encodeURIComponent(JSON.stringify(music))+'"'),music);
  assert.throws(()=>readWorkFile(JSON.stringify({...legacy,overrides:{music:expected}})));
  assert.throws(()=>readWorkFile(JSON.stringify({...legacy,overrides:{music,sharedFields:{opacity:60}}})));
});
