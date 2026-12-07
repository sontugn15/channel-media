import { Muxer, ArrayBufferTarget, FileSystemWritableFileStreamTarget } from 'mp4-muxer';
import './scene.js';
const Q = new URLSearchParams(location.search), W = 1920, HH = 1080, FPS = 30, total = Number(Q.get('n')) || window.__film.total;
const ui = document.createElement('div');
ui.style.cssText = 'position:fixed;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;background:rgba(30,22,14,.55);font:18px/1.5 Segoe UI,Arial,sans-serif;color:#2e2016';
ui.innerHTML = '<div style="background:#f5ecd6;padding:34px 42px;border-radius:10px;max-width:620px;box-shadow:0 12px 50px #0008"><b style="font-size:24px">Lăng Tần Thủy Hoàng: xuất phim</b><p id=m></p><button id=go style="font:600 20px Segoe UI,Arial;padding:14px 30px;background:#b23a26;color:#fff;border:0;border-radius:8px;cursor:pointer">Xuất phim</button><div id=bar style="height:12px;background:#d9c99f;border-radius:6px;margin-top:18px;display:none"><div id=fill style="height:100%;width:0;background:#b23a26;border-radius:6px"></div></div></div>';
document.body.appendChild(ui);
const $ = (i) => ui.querySelector('#' + i), say = (t) => { $('m').textContent = t; };
const gl = document.querySelector('canvas').getContext('webgl2'), ext = gl.getExtension('WEBGL_debug_renderer_info'), gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '?';
say('Card đồ họa: ' + gpu + '. ' + (/swiftshader|basic render/i.test(gpu) ? 'Chrome đang chạy không có GPU nên sẽ rất chậm: bật "Use graphics acceleration" trong cài đặt Chrome rồi mở lại.' : 'Bấm nút, lưu file vào Documents\\channel-media và để tab này mở tới khi xong.'));
__papercraft.step(0.0001);
const yieldTo = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
let busy = false;
async function run() {
  if (busy) return; busy = true; $('go').disabled = true; $('go').style.opacity = 0.5;
  const back = (t) => { busy = false; $('go').disabled = false; $('go').style.opacity = 1; say(t); };
  let target, file = null;
  try { if (window.showSaveFilePicker && !Q.has('n')) { const h = await showSaveFilePicker({ suggestedName: 'tan-hinh-2.mp4', startIn: 'documents', types: [{ description: 'MP4', accept: { 'video/mp4': ['.mp4'] } }] }); file = await h.createWritable(); } } catch (e) { return back('Chưa chọn chỗ lưu. Bấm lại nút để bắt đầu.'); }
  $('go').style.display = 'none'; $('bar').style.display = 'block';
  target = file ? new FileSystemWritableFileStreamTarget(file) : new ArrayBufferTarget();
  const muxer = new Muxer({ target, video: { codec: 'avc', width: W, height: HH, frameRate: FPS }, fastStart: file ? false : 'in-memory' });
  let err = null, cfg = null; const base = { codec: 'avc1.640028', width: W, height: HH, bitrate: 11e6, framerate: FPS, latencyMode: 'quality' };
  for (const hw of ['prefer-software', 'no-preference', 'prefer-hardware']) { const c = { ...base, hardwareAcceleration: hw }; if ((await VideoEncoder.isConfigSupported(c)).supported) { cfg = c; break; } }
  if (!cfg) return say('Trình duyệt này không ghi được MP4. Mở file bằng Chrome hoặc Edge mới nhất.');
  const enc = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: (e) => { err = e; } }); enc.configure(cfg);
  const cv = document.querySelector('canvas'); let lock = null; try { lock = await navigator.wakeLock?.request('screen'); } catch (e) {}
  let lost = false; cv.addEventListener('webglcontextlost', () => { lost = true; });
  __papercraft.restart(); ui.style.background = 'transparent'; ui.style.alignItems = 'flex-end';
  const t0 = performance.now();
  for (let i = 0; i < total; i++) {
    __papercraft.step(1 / FPS); if (Math.abs(__papercraft.time - (i + 1) / FPS) > 0.2) return say('Lỗi đồng hồ phim ở khung ' + i + '. Tải lại trang rồi bấm lại.'); if (err || lost) return say('Bị dừng giữa chừng: ' + (err ? err.message : 'card đồ họa bị ngắt') + '. Tải lại trang rồi thử lại.');
    const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); enc.encode(f, { keyFrame: i % 60 === 0 }); f.close();
    while (enc.encodeQueueSize > 4) await new Promise((r) => { enc.addEventListener('dequeue', r, { once: true }); });
    await yieldTo();
    if (i % 15 === 0) { const s = (performance.now() - t0) / 1000, left = s / (i + 1) * (total - i - 1); $('fill').style.width = (100 * i / total) + '%'; say(`Đang xuất: ${i} / ${total} khung hình, còn khoảng ${Math.max(1, Math.ceil(left / 60))} phút. Đừng đóng tab.`); document.title = Math.round(100 * i / total) + '% Tần'; }
  }
  await enc.flush(); muxer.finalize(); if (file) await file.close(); else { window.__out = target.buffer; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([target.buffer], { type: 'video/mp4' })); a.download = 'tan-hinh.mp4'; if (!Q.has('n')) a.click(); }
  $('fill').style.width = '100%'; lock?.release?.(); window.__done = (performance.now() - t0) / 1000; document.title = 'XONG Tần'; say('Xong. Quay lại chat và nhắn "xong".');
}
$('go').onclick = run;
