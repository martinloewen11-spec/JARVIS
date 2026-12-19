const $=id=>document.getElementById(id),DB="jarvis_v5_";
const read=(k,d=[])=>{try{return JSON.parse(localStorage.getItem(DB+k))??d}catch{return d}},write=(k,v)=>localStorage.setItem(DB+k,JSON.stringify(v));
for(let i=localStorage.length-1;i>=0;i--){const key=localStorage.key(i);if(key?.startsWith("jarvis_")&&!key.startsWith(DB))localStorage.removeItem(key)}
let data={tasks:read("tasks",[]),events:read("events",[]),projects:read("projects",[]),notes:read("notes",[]),memory:read("memory",[]),routines:read("routines",[]),school:read("school",""),chat:read("chat",[]),actions:read("actions",[])},engine=null,busy=false,recognition=null,liveVoice=false,waitingForSpeech=false;
const defaults={open:"JARVIS - Website öffnen",note:"JARVIS - Notiz speichern",reminder:"JARVIS - Erinnerung erstellen",action:"JARVIS - Aktion ausführen"};let shortcutNames={...defaults,...read("shortcuts",{})};
function toast(s){const t=$("toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function persist(k){write(k,data[k])}
function go(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===id));window.scrollTo(0,0);render()}
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>go(b.dataset.view));
$("dateText").textContent=new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"numeric",month:"long"}).format(new Date()).toUpperCase();
function addRow(target,items,kind){const el=$(target);if(!el)return;el.innerHTML="";if(!items.length){el.innerHTML='<div class="muted small">Noch keine Einträge vorhanden.</div>';return}items.forEach((it,i)=>{const row=document.createElement("div");row.className="list-row";if(kind==="tasks"){const cb=document.createElement("input");cb.type="checkbox";cb.className="row-check";cb.checked=!!it.done;cb.onchange=()=>{it.done=cb.checked;persist("tasks");render()};row.append(cb)}const main=document.createElement("div");main.className="row-main";const title=document.createElement("b");title.textContent=it.title||it.text||it.content||"Eintrag";if(kind==="tasks"&&it.done)title.style.textDecoration="line-through";main.append(title);const meta=document.createElement("small");meta.textContent=it.meta||it.date||it.category||it.created||"";main.append(meta);row.append(main);if(it.priority&&it.priority!=="Normal"){const p=document.createElement("span");p.className="priority";p.textContent=it.priority;row.append(p)}const del=document.createElement("button");del.className="row-delete";del.textContent="×";del.onclick=()=>{items.splice(i,1);persist(kind);render()};row.append(del);el.append(row)})}
function render(){addRow("taskList",data.tasks,"tasks");addRow("eventList",data.events,"events");addRow("projectList",data.projects,"projects");addRow("noteList",data.notes,"notes");addRow("memoryList",data.memory,"memory");addRow("routineListFull",data.routines,"routines");addRow("actionHistory",data.actions,"actions");$("taskCount").textContent=data.tasks.filter(x=>!x.done).length;$("projectCount").textContent=data.projects.length;$("noteCount").textContent=data.notes.length;$("routineCount").textContent=data.routines.length;$("schoolSaved").textContent=data.school?"Schulnotiz lokal gespeichert.":"";$("schoolInput").value=data.school;$("shortcutOpen").value=shortcutNames.open;$("shortcutNote").value=shortcutNames.note;$("shortcutReminder").value=shortcutNames.reminder;$("shortcutAction").value=shortcutNames.action;renderShortcuts()}
function renderShortcuts(){const el=$("shortcutList");el.innerHTML="";for(const [key,name] of Object.entries(shortcutNames)){const row=document.createElement("div");row.className="action-entry";const label=document.createElement("span");label.textContent=name;const btn=document.createElement("button");btn.textContent=key==="open"?"Test öffnen":key==="note"?"Test-Notiz":key==="reminder"?"Test-Erinnerung":"Test-Aktion";btn.onclick=()=>runShortcut(name,key==="open"?"https://www.apple.com":key==="note"?"JARVIS Testnotiz":key==="reminder"?"JARVIS Test-Erinnerung":JSON.stringify({action:"start_timer",input:"1 Minute"}));row.append(label,btn);el.append(row)}}
$("taskForm").onsubmit=e=>{e.preventDefault();const text=$("taskInput").value.trim();if(!text)return;data.tasks.unshift({text,priority:$("taskPriority").value,done:false,created:new Date().toLocaleDateString("de-DE")});persist("tasks");$("taskInput").value="";render();toast("Aufgabe gespeichert.")};
$("eventForm").onsubmit=e=>{e.preventDefault();const title=$("eventTitle").value.trim(),date=$("eventDate").value;if(!title||!date)return;data.events.push({title,date:date+" · "+$("eventTime").value});data.events.sort((a,b)=>a.date.localeCompare(b.date));persist("events");$("eventTitle").value="";render();toast("Termin gespeichert.")};
$("projectForm").onsubmit=e=>{e.preventDefault();const title=$("projectInput").value.trim();if(!title)return;data.projects.unshift({title,created:new Date().toLocaleDateString("de-DE")});persist("projects");$("projectInput").value="";render();toast("Projekt angelegt.")};
$("noteForm").onsubmit=e=>{e.preventDefault();const title=$("noteTitle").value.trim(),content=$("noteBody").value.trim();if(!title&&!content)return;data.notes.unshift({title:title||"Notiz",content,meta:new Date().toLocaleDateString("de-DE")});persist("notes");$("noteTitle").value="";$("noteBody").value="";render();toast("Notiz gespeichert.")};
$("memoryForm").onsubmit=e=>{e.preventDefault();const content=$("memoryInput").value.trim();if(!content)return;data.memory.unshift({title:content,category:$("memoryCategory").value,created:new Date().toLocaleDateString("de-DE")});persist("memory");$("memoryInput").value="";render();toast("Im Gedächtnis gespeichert.")};
$("routineForm").onsubmit=e=>{e.preventDefault();const text=$("routineInput").value.trim();if(!text)return;data.routines.unshift({title:text,created:new Date().toLocaleDateString("de-DE")});persist("routines");$("routineInput").value="";render();toast("Routine ergänzt.")};
$("schoolForm").onsubmit=e=>{e.preventDefault();data.school=$("schoolInput").value;persist("school");render();toast("Schulnotiz gespeichert.")};
function runShortcut(name,payload,approved=false){
 if(!name){toast("Bitte Kurzbefehl-Namen eintragen.");return false}
 if(!approved&&!confirm("JARVIS möchte den iPhone-Kurzbefehl starten:\n"+name+"\n\nInhalt: "+payload+"\n\nFortfahren?"))return false;
 location.href="shortcuts://run-shortcut?name="+encodeURIComponent(name)+"&input=text&text="+encodeURIComponent(payload);
 data.actions.unshift({title:"An iOS übergeben: "+name,meta:new Date().toLocaleString("de-DE")});
 data.actions=data.actions.slice(0,12);persist("actions");render();
 toast("An iOS übergeben. Den tatsächlichen Abschluss kann JARVIS nicht automatisch prüfen.");
 return true
}
function dispatchDeviceAction(action,input){
 const safe=["open_app","open_url","start_timer","set_focus"];
 const auto=read("autoRoutineActions",false)&&safe.includes(action);
 return runShortcut(shortcutNames.action,JSON.stringify({action,input}),auto);
}
function saveChat(){write("chat",data.chat.slice(-40))}
function addMessage(text,who="jarvis",save=true){const el=$("chatLog"),div=document.createElement("div");div.className="message "+who;if(who==="jarvis"){const label=document.createElement("span");label.className="msg-label";label.textContent="JARVIS";div.append(label)}div.append(document.createTextNode(text));el.append(div);el.scrollTop=el.scrollHeight;if(save){data.chat.push({text,who});saveChat()}if(who==="jarvis"&&$("speakToggle").checked)speakText(text);}
function getGermanVoices(){if(!("speechSynthesis"in window))return[];return speechSynthesis.getVoices().filter(v=>/^de([-_]|$)/i.test(v.lang))}
function populateVoices(){const select=$("voiceSelect");if(!select)return;const voices=getGermanVoices(),saved=read("voiceURI","");select.innerHTML="";if(!voices.length){const opt=document.createElement("option");opt.value="";opt.textContent="Systemstimme (Deutsch, falls verfügbar)";select.append(opt);return}voices.forEach(v=>{const opt=document.createElement("option");opt.value=v.voiceURI;opt.textContent=v.name+" · "+v.lang;select.append(opt)});select.value=voices.some(v=>v.voiceURI===saved)?saved:voices[0].voiceURI}
function speakText(text){if(!("speechSynthesis"in window)){toast("Sprachausgabe wird nicht unterstützt.");if(liveVoice)startListening();return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="de-DE";const selected=$("voiceSelect")?.value;const voice=getGermanVoices().find(v=>v.voiceURI===selected);if(voice)u.voice=voice;u.rate=0.96;u.pitch=0.88;u.onend=()=>{if(liveVoice)startListening()};u.onerror=()=>{if(liveVoice)startListening()};speechSynthesis.speak(u)}
function restoreChat(){if(data.chat.length){$("chatLog").innerHTML="";data.chat.slice(-30).forEach(m=>addMessage(m.text,m.who,false))}}
function saveTask(text){data.tasks.unshift({text,priority:"Normal",done:false,created:new Date().toLocaleDateString("de-DE")});persist("tasks");render()}
function findMemory(q){const terms=q.toLowerCase().split(/\W+/).filter(x=>x.length>3);return data.memory.map(m=>({m,score:terms.filter(t=>(m.title+" "+m.category).toLowerCase().includes(t)).length})).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.m.title)}
async function localAction(q){
 const value=q.trim();let m;
 m=value.match(/^(?:erstelle|füge hinzu|trag ein|lege an)\s*(?:eine?\s*)?aufgabe\s*:?\s*(.+)$/i);
 if(m){const v=m[1].trim();if(!confirm("Aufgabe speichern?\n"+v))return "Aktion abgebrochen.";saveTask(v);return "Aufgabe gespeichert: "+v;}
 m=value.match(/^(?:erstelle|schreibe|speichere)\s*(?:eine?\s*)?notiz\s*:?\s*(.+)$/i);
 if(m){const v=m[1].trim();if(!confirm("Notiz speichern?\n"+v))return "Aktion abgebrochen.";data.notes.unshift({title:"Notiz",content:v,meta:new Date().toLocaleDateString("de-DE")});persist("notes");render();return "Notiz gespeichert.";}
 m=value.match(/^(?:merke dir|merk dir|erinnere dich daran)\s*:?\s*(.+)$/i);
 if(m){const v=m[1].trim();if(!confirm("Im Gedächtnis speichern?\n"+v))return "Aktion abgebrochen.";data.memory.unshift({title:v,category:"Wichtig",created:new Date().toLocaleDateString("de-DE")});persist("memory");render();return "Im Gedächtnis gespeichert.";}
 if(/(?:zeige|liste|was sind).*(?:aufgaben|tasks)/i.test(value)){const a=data.tasks.filter(t=>!t.done);return a.length?"Deine offenen Aufgaben:\n"+a.map((t,i)=>(i+1)+". "+t.text).join("\n"):"Keine offenen Aufgaben.";}
 if(/(?:zeige|liste).*(?:notizen)/i.test(value))return data.notes.length?"Deine letzten Notizen:\n"+data.notes.slice(0,8).map(n=>"• "+(n.title||n.content)).join("\n"):"Noch keine Notizen.";
 if(/(?:zeige|was weißt|erinnerst du).*(?:gedächtnis|gemerkt|über mich)/i.test(value))return data.memory.length?"Dein Gedächtnis:\n"+data.memory.slice(0,8).map(x=>"• "+x.title).join("\n"):"Dein Gedächtnis ist leer.";
 m=value.match(/^(?:öffne|zeige)\s+(?:den\s+)?(?:bereich\s+)?(start|übersicht|assistent|aufgaben|kalender|projekte|notizen|gedächtnis|routinen|schule|aktionen|einstellungen)$/i);
 if(m){const map={start:"home",übersicht:"home",assistent:"assistant",aufgaben:"tasks",kalender:"calendar",projekte:"projects",notizen:"notes",gedächtnis:"memory",routinen:"routines",schule:"school",aktionen:"control",einstellungen:"settings"};go(map[m[1].toLowerCase()]);return "Bereich geöffnet.";}
 m=value.match(/^(?:erstelle|lege an)\s*(?:ein\s*)?projekt\s*:?\s*(.+)$/i);
 if(m){const v=m[1].trim();if(!confirm("Projekt anlegen?\n"+v))return "Aktion abgebrochen.";data.projects.unshift({title:v,created:new Date().toLocaleDateString("de-DE")});persist("projects");render();return "Projekt angelegt: "+v;}
 m=value.match(/^(?:starte|setze)\s*(?:einen?\s*)?timer(?:\s+für)?\s+(.+)$/i);
 if(m)return dispatchDeviceAction("start_timer",m[1])?"Timer-Auftrag an iOS übergeben. Prüfe Kurzbefehle.":"Timer nicht gestartet.";
 m=value.match(/^(?:aktiviere|schalte)\s*(?:den\s*)?fokus\s+(.+?)(?:\s+ein)?$/i);
 if(m)return dispatchDeviceAction("set_focus",m[1])?"Fokus-Auftrag an iOS übergeben.":"Fokus-Aktion abgebrochen.";
 m=value.match(/^(?:öffne|starte)\s+(?:die\s+)?(safari|kamera|einstellungen|fotos|musik|kalender|uhr|notizen)(?:-app|\s+app)?$/i);
 if(m)return dispatchDeviceAction("open_app",m[1].toLowerCase())?"App-Auftrag an iOS übergeben.":"App-Aktion abgebrochen.";
 m=value.match(/^(?:öffne|starte)\s+(https?:\/\/\S+)$/i);
 if(m)return dispatchDeviceAction("open_url",m[1])?"Website-Auftrag an iOS übergeben.":"Website-Aktion abgebrochen.";
 m=value.match(/^(?:erstelle|setze)\s*(?:eine?\s*)?erinnerung\s*:?\s*(.+)$/i);
 if(m)return dispatchDeviceAction("create_reminder",m[1])?"Erinnerungs-Auftrag an iOS übergeben.":"Erinnerung nicht gestartet.";
 return null;
}
async function smartAction(q){return null;}
async function answer(q){
 if(busy)return;
 busy=true;
 $("sendButton").disabled=true;
 try{
  const action=await localAction(q);
  if(action){addMessage(action);return;}
  if(!engine){addMessage("Mein lokales KI-Modell ist noch nicht geladen. Die lokalen Funktionen für Aufgaben, Notizen und Gedächtnis bleiben verfügbar.");return;}
  const messages=[{role:"system",content:"Du bist JARVIS, ein ruhiger, kompetenter persönlicher Assistent. Antworte auf Deutsch. Du bist ein lokales Modell im Browser und nicht ChatGPT. Behaupte niemals, Aktionen außerhalb dieser App ausgeführt zu haben."},...data.chat.slice(-10).map(m=>({role:m.who==="user"?"user":"assistant",content:m.text})),{role:"user",content:q}];
  const out=await engine.chat.completions.create({messages,temperature:.65,max_tokens:260});
  addMessage(out.choices?.[0]?.message?.content?.trim()||"Ich konnte gerade keine Antwort erzeugen.");
 }catch(e){
  addMessage("Es gab ein Problem mit JARVIS. Bitte versuche es erneut.");
  const status=$("modelMessage");if(status)status.textContent=String(e.message||e);
 }finally{
  busy=false;
  $("sendButton").disabled=false;
  if(liveVoice&&waitingForSpeech){waitingForSpeech=false;if(!$("speakToggle").checked)startListening();}
 }
}
function send(){const q=$("chatInput").value.trim();if(!q)return;$("chatInput").value="";addMessage(q,"user");answer(q)}
$("sendButton").onclick=send;$("chatInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}});
document.querySelectorAll("[data-prompt]").forEach(b=>b.onclick=()=>{$("chatInput").value=b.dataset.prompt;send()});
$("clearChat").onclick=()=>{if(confirm("Gesprächsverlauf löschen?")){data.chat=[];saveChat();$("chatLog").innerHTML="";addMessage("Neuer Gesprächsverlauf gestartet.")}};
async function loadModel(){if(engine){toast("Das lokale KI-Modell ist bereits geladen.");return}if(!navigator.gpu){$("modelMessage").textContent="WebGPU wird in diesem Browser nicht unterstützt. Die lokalen JARVIS-Funktionen bleiben verfügbar.";toast("WebGPU nicht verfügbar.");return}$("loadModel").disabled=true;$("modelMessage").textContent="KI-Modell wird geladen. Bitte diese Seite geöffnet lassen.";try{const {CreateMLCEngine}=await import("https://esm.run/@mlc-ai/web-llm");engine=await CreateMLCEngine("LFM2.5-350M-q4f16_1-MLC",{initProgressCallback:p=>{$("modelProgress").style.width=Math.round((p.progress||0)*100)+"%";$("modelMessage").textContent=p.text||"Modell wird geladen …"}});$("modelBadge").textContent="ONLINE";$("modelStatus").textContent="GELADEN";$("modelStatus").className="good";$("modelState").textContent="GELADEN";$("modelState").style.color="var(--green)";$("modelMessage").textContent="Lokales KI-Modell ist bereit.";toast("JARVIS KI ist bereit.")}catch(e){engine=null;$("modelMessage").textContent="Laden fehlgeschlagen: "+(e.message||"Unbekannter Fehler")+". WebGPU oder Gerätespeicher reicht möglicherweise nicht aus.";toast("KI-Modell konnte nicht geladen werden.")}finally{$("loadModel").disabled=false}}
$("loadModel").onclick=loadModel;
function startListening(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){liveVoice=false;$("voiceStatus").textContent="Dieser Browser unterstützt keine fortlaufende Spracheingabe. Nutze den Mikrofonknopf für einzelne Nachrichten.";toast("Spracheingabe nicht verfügbar.");return}if(recognition||busy)return;recognition=new SR();recognition.lang="de-DE";recognition.interimResults=false;recognition.continuous=false;recognition.onresult=e=>{$("chatInput").value=e.results[0][0].transcript;if($("autoSendToggle").checked){waitingForSpeech=true;send()}else{$("voiceStatus").textContent="Erkannt: "+$("chatInput").value;liveVoice=false}};recognition.onerror=()=>{$("voiceStatus").textContent="Mikrofonzugriff oder Spracheingabe fehlgeschlagen.";liveVoice=false;updateVoiceMode()};recognition.onend=()=>{$("voiceOrb").classList.remove("listening");recognition=null;if(!liveVoice&&$("voiceStatus").textContent==="Ich höre zu …")$("voiceStatus").textContent="Spracheingabe beendet."};$("voiceOrb").classList.add("listening");$("voiceStatus").textContent="Ich höre zu …";try{recognition.start()}catch(e){recognition=null;liveVoice=false;updateVoiceMode();$("voiceStatus").textContent="Mikrofon konnte nicht gestartet werden."}}function updateVoiceMode(){$("voiceToggle").textContent=liveVoice?"Live-Gespräch beenden":"Live-Gespräch starten";$("voiceStatus").textContent=liveVoice?"JARVIS hört zu. Nach jeder Antwort hört er wieder zu.":"Tippe auf „Live-Gespräch starten“, um zu sprechen."}function listen(){if(liveVoice){liveVoice=false;if(recognition){recognition.stop();recognition=null}if("speechSynthesis"in window)speechSynthesis.cancel();$("voiceOrb").classList.remove("listening");updateVoiceMode();return}liveVoice=true;updateVoiceMode();startListening()}
function singleListen(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast("Spracheingabe wird in diesem Browser nicht unterstützt.");return}if(recognition){recognition.stop();recognition=null;return}const one=new SR();one.lang="de-DE";one.interimResults=false;one.onresult=e=>{$("chatInput").value=e.results[0][0].transcript;if($("autoSendToggle").checked)send()};one.onerror=()=>toast("Mikrofon konnte nicht gestartet werden.");one.start()}$("micButton").onclick=singleListen;$("voiceToggle").onclick=listen;$("voiceOrb").onclick=listen;
$("autoRoutineActions").checked=read("autoRoutineActions",false);
$("saveSettings").onclick=()=>{write("speak",$("speakToggle").checked);write("autoSend",$("autoSendToggle").checked);write("autoRoutineActions",$("autoRoutineActions").checked);shortcutNames={...shortcutNames,open:$("shortcutOpen").value.trim()||defaults.open,note:$("shortcutNote").value.trim()||defaults.note,reminder:$("shortcutReminder").value.trim()||defaults.reminder,action:$("shortcutAction").value.trim()||defaults.action};write("shortcuts",shortcutNames);renderShortcuts();toast("Einstellungen gespeichert.")};
$("speakToggle").checked=read("speak",true);$("autoSendToggle").checked=read("autoSend",true);
populateVoices();if("speechSynthesis"in window)speechSynthesis.addEventListener("voiceschanged",populateVoices);
$("voiceSelect").onchange=()=>write("voiceURI",$("voiceSelect").value);
$("testVoice").onclick=()=>speakText("Guten Tag. JARVIS ist bereit. Wie kann ich dir helfen?");

$("eraseData").onclick=()=>{if(!confirm("Wirklich alle lokalen JARVIS-Daten löschen?"))return;Object.keys(localStorage).filter(k=>k.startsWith(DB)).forEach(k=>localStorage.removeItem(k));location.reload()};
restoreChat();render();updateVoiceMode();if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));window.addEventListener("load",()=>{if(!engine){$("modelMessage").textContent="JARVIS initialisiert das lokale KI-Gehirn automatisch. Beim ersten Start kann der Download einige Minuten dauern.";loadModel()}});