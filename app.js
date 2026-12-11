const DB_NAME="memepilot-db", STORE="videos", TIMES=["08:00","11:00","14:00","17:00","20:00"];
const $=id=>document.getElementById(id);
let db;
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function openDb(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>req.result.createObjectStore(STORE,{keyPath:"id",autoIncrement:true});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function allVideos(){return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function saveVideo(item){return new Promise((resolve,reject)=>{const r=db.transaction(STORE,"readwrite").objectStore(STORE).add(item);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function updateVideo(item){return new Promise((resolve,reject)=>{const r=db.transaction(STORE,"readwrite").objectStore(STORE).put(item);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error)})}
function removeVideo(id){return new Promise((resolve,reject)=>{const r=db.transaction(STORE,"readwrite").objectStore(STORE).delete(id);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error)})}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function render(){const items=await allVideos();$("videoCount").textContent=items.length;$("queueLabel").textContent=`${items.length} video${items.length===1?"":"s"}`;$("empty").hidden=items.length>0;$("queue").innerHTML="";
 for(const item of items){const url=URL.createObjectURL(item.blob);const card=document.createElement("article");card.className="video-card";card.innerHTML=`<video src="${url}" muted playsinline preload="metadata"></video><div class="video-info"><strong>${escapeHtml(item.name)}</strong><textarea rows="2" aria-label="Caption" placeholder="Write a funny caption…">${escapeHtml(item.caption||"")}</textarea><div class="actions"><button class="small share">Share to TikTok…</button><button class="small save">Save caption</button><button class="small danger delete">Remove</button></div></div>`;
 const ta=card.querySelector("textarea");card.querySelector(".save").onclick=async()=>{item.caption=ta.value;await updateVideo(item);toast("Caption saved")};
 card.querySelector(".delete").onclick=async()=>{await removeVideo(item.id);URL.revokeObjectURL(url);render();toast("Video removed")};
 card.querySelector(".share").onclick=async()=>{item.caption=ta.value;await updateVideo(item);const file=new File([item.blob],item.name,{type:item.blob.type||"video/mp4"});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:"MemePilot video",text:item.caption});}catch(e){if(e.name!=="AbortError")toast("Sharing isn't available here.")}}else toast("This browser can't share video files. Open TikTok and upload the saved video from your gallery.");};
 $("queue").appendChild(card);
 }}
$("pickBtn").onclick=()=>$("filePicker").click();
$("filePicker").onchange=async e=>{const files=[...e.target.files].filter(f=>f.type.startsWith("video/"));for(const f of files){await saveVideo({name:f.name,blob:f,caption:""});}e.target.value="";await render();toast(`${files.length} video${files.length===1?"":"s"} added`)}
$("slots").innerHTML=TIMES.map((t,i)=>`<div class="slot"><b>${t}</b><span>Post ${i+1}</span></div>`).join("");
$("nextSlot").textContent=TIMES.find(t=>{const [h,m]=t.split(":").map(Number),d=new Date();return h*60+m>d.getHours()*60+d.getMinutes()})||TIMES[0];
$("notifyBtn").onclick=async()=>{if(!("Notification"in window)){toast("Notifications aren't supported by this browser.");return}const p=await Notification.requestPermission();if(p==="granted"){toast("Notifications enabled while MemePilot is open.");startReminders()}else toast("Notification permission wasn't granted.")};
let lastFired="";
function startReminders(){setInterval(()=>{const d=new Date(),hh=String(d.getHours()).padStart(2,"0"),mm=String(d.getMinutes()).padStart(2,"0"),key=`${d.toDateString()}-${hh}:${mm}`;if(TIMES.includes(`${hh}:${mm}`)&&lastFired!==key){lastFired=key;new Notification("MemePilot posting reminder",{body:`It's ${hh}:${mm}. Review your video and share it to TikTok when ready.`})}},15000)}
document.querySelectorAll(".idea").forEach(b=>b.onclick=()=>{const caption=b.dataset.caption;const first=$("queue").querySelector("textarea");if(first){first.value=caption;toast("Format added to the first video's caption. Save it to keep it.")}else toast("Add a video first, then choose a meme format.")});
(async()=>{db=await openDb();await render();if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});if(Notification.permission==="granted")startReminders()})().catch(e=>toast("Couldn't open local video storage: "+e.message));
