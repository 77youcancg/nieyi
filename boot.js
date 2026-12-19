(() => {
const layer=document.createElement('div');
layer.style.cssText='position:fixed;inset:0;z-index:50;background:#142b30;color:#f4e6cb;display:grid;place-content:center;text-align:center;padding:30px;font:18px sans-serif;line-height:1.8';
document.body.append(layer);
const title=document.createElement('h2'),message=document.createElement('p'),retry=document.createElement('button');
title.textContent='正在启动云阙';message.textContent='正在检查 3D 图形支持…';retry.textContent='重新检测';retry.onclick=()=>location.reload();retry.hidden=true;
layer.append(title,message,retry);
function failed(text){layer.style.display='grid';title.textContent='游戏尚未启动';message.textContent=text;retry.hidden=false;}
window.addEventListener('error',e=>failed('启动出错。'+(e.message||'资源加载失败，请重试。')));
let gl;
try {gl=document.createElement('canvas').getContext('webgl2');}catch{}
if(!gl){failed('当前浏览器无法启用 WebGL 2，因此无法显示 3D 游戏。请在支持 WebGL 2 的 Chrome 或 Edge 中开启图形加速后打开。共享浏览器禁用 WebGL 时，刷新链接无法解决。');return}
gl.getExtension('WEBGL_lose_context')?.loseContext();
message.textContent='正在加载人物和世界，请稍候…';
window.gameReady=()=>{layer.remove()};
const script=document.createElement('script');script.src=new URL('game.js?v=54',document.baseURI).href;script.onerror=()=>failed('游戏文件下载失败，请检查网络后重试。');
document.body.append(script);
})();
