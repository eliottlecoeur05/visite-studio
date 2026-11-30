const { chromium } = require('playwright');
const { spawn } = require('child_process');
(async () => {
  const FPS = 25;
  const b = await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const f = await b.newPage({ viewport: {width:540,height:960}, deviceScaleFactor: 2 });
  await f.goto('http://localhost:8765/index.html#film');
  await f.evaluate(()=>window.__film.ready);
  await f.evaluate(()=>document.fonts.ready);
  const dur = await f.evaluate(()=>window.__film.duration);
  const n = Math.round(dur*FPS);
  const ff = spawn('ffmpeg', ['-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-preset','medium','-movflags','+faststart','visite-alpe-huez.mp4'], {stdio:['pipe','ignore','inherit']});
  const t0 = Date.now();
  for (let i=0;i<n;i++){
    await f.evaluate(t=>window.__film.seek(t), i/FPS);
    const buf = await f.screenshot({type:'jpeg', quality:92});
    if (!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain', r));
    if (i%100===0) console.log(i, '/', n, ((Date.now()-t0)/1000).toFixed(0)+'s');
  }
  ff.stdin.end(); await new Promise(r=>ff.on('close', r));
  console.log('done', ((Date.now()-t0)/1000).toFixed(0)+'s');
  await b.close();
})();
