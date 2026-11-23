// Fake meta.ai and vibes.ai (same labels as the real UI as far as known) to test the factory's own logic offline.
// Meta: 4 images, the FIRST one has a face (must be rejected; a clean alternate must become the main photo).
// Vibes: start frame via "Start, end frame" -> "Start frame" -> file chooser; Advanced -> 720p; two videos come back
//        as blob: URLs, the first with faces (must be rejected; the clean one promoted).
import fs from "node:fs";
import path from "node:path";

const D = import.meta.dirname;
const META = `<!doctype html><html><body style="font-family:sans-serif">
<button>Settings</button>
<div id="chat"></div>
<input type="text" aria-label="Ask Meta AI" placeholder="Ask Meta AI anything..." style="width:600px">
<button aria-label="Send">Send</button>
<script>
const box=document.querySelector('input');
box.addEventListener('keydown',e=>{ if(e.key!=='Enter') return;
  const p=document.createElement('p'); p.textContent=box.value; chat.append(p); box.value='';
  setTimeout(()=>{ for(const f of ['face.jpg','clean1.jpg','clean2.jpg','clean1.jpg?b']){ const i=new Image(); i.src='https://mock.local/'+f; i.width=300; chat.append(i);} },3000);
});
</script></body></html>`;
const VIBES = `<!doctype html><html><body style="background:#111;color:#eee;font-family:sans-serif">
<button role="tab">Generate</button><button role="tab">Timeline</button>
<div id="menu" hidden><div role="menuitem" id="sf">Start frame</div><div role="menuitem">End frame</div></div>
<div id="adv" hidden><button>480p</button><button id="r720">720p</button></div>
<input type="file" id="file" style="display:none" accept="image/*">
<div id="grid"></div>
<textarea placeholder="Describe a video..." style="width:600px"></textarea>
<button>Video</button><button>Ingredients</button><button id="frames">Start, end frame</button><button id="advb">Advanced</button>
<button aria-label="Send" id="send">↑</button>
<p id="st"></p>
<script>
let uploaded=false,res='480p';
frames.onclick=()=>menu.hidden=false;
sf.onclick=()=>{menu.hidden=true; file.click();};
file.onchange=()=>{uploaded=file.files.length>0; st.textContent='uploaded '+uploaded;};
advb.onclick=()=>adv.hidden=!adv.hidden;
r720.onclick=()=>{res='720p'};
send.onclick=async()=>{
  const prompt=document.querySelector('textarea').value;
  st.textContent='generating res='+res+' uploaded='+uploaded+' prompt='+prompt.length;
  if(!uploaded||res!=='720p'||!prompt){ st.textContent='Something went wrong (missing upload/res/prompt)'; return; }
  setTimeout(async()=>{ for(const f of ['face.mp4','clean.mp4']){ const b=await (await fetch('https://mock.local/'+f)).blob();
     const v=document.createElement('video'); v.src=URL.createObjectURL(b); v.width=320; v.height=180; v.muted=true; grid.append(v);} },4000);
};
</script></body></html>`;

export async function installMocks(ctx) {
  await ctx.route("https://www.meta.ai/**", r => r.fulfill({ contentType: "text/html", body: META }));
  await ctx.route("https://vibes.ai/**", r => r.fulfill({ contentType: "text/html", body: VIBES }));
  await ctx.route("https://mock.local/**", r => {
    const f = path.join(D, new URL(r.request().url()).pathname.slice(1));
    r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": f.endsWith(".mp4") ? "video/mp4" : "image/jpeg" }, body: fs.readFileSync(f) });
  });
}
