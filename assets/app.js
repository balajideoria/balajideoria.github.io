(function(){
"use strict";
var WA="916394622993";
var lang=localStorage.getItem("ash-lang")||"en";
function t(en,hi){return lang==="hi"?hi:en;}
function applyLang(l){
  lang=l;localStorage.setItem("ash-lang",l);document.documentElement.lang=l==="hi"?"hi":"en";
  document.querySelectorAll("[data-en]").forEach(function(el){el.textContent=el.getAttribute(l==="hi"?"data-hi":"data-en")||el.getAttribute("data-en");});
  document.querySelectorAll("[data-en-ph]").forEach(function(el){el.placeholder=el.getAttribute(l==="hi"?"data-hi-ph":"data-en-ph")||"";});
  document.querySelectorAll("[data-en-alt]").forEach(function(el){el.alt=el.getAttribute(l==="hi"?"data-hi-alt":"data-en-alt")||"";});
  document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.lang===l);b.setAttribute("aria-pressed",b.dataset.lang===l);});
  document.dispatchEvent(new CustomEvent("langchange",{detail:l}));
}
document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){applyLang(b.dataset.lang);});});
var burger=document.querySelector(".burger"),nav=document.querySelector("nav.main");
if(burger&&nav){burger.addEventListener("click",function(){nav.classList.toggle("open");burger.setAttribute("aria-expanded",nav.classList.contains("open"));});}
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.08});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});}
else{document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in");});}
/* Lightbox */
var lb=document.querySelector(".lightbox");
if(lb){var lbImg=lb.querySelector("img"),lbCap=lb.querySelector(".cap");
 document.querySelectorAll("[data-lightbox]").forEach(function(btn){btn.addEventListener("click",function(){
   lbImg.src=btn.getAttribute("data-lightbox");lbImg.alt=btn.getAttribute("data-cap")||"";
   lbCap.textContent=btn.getAttribute(lang==="hi"?"data-cap-hi":"data-cap")||btn.getAttribute("data-cap")||"";
   lb.classList.add("open");lb.querySelector("button").focus();});});
 lb.addEventListener("click",function(e){if(e.target===lb||e.target.tagName==="BUTTON"){lb.classList.remove("open");lbImg.src="";}});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"){lb.classList.remove("open");}});}
/* Filters */
document.querySelectorAll("[data-filter-group]").forEach(function(group){
 var target=document.querySelector(group.getAttribute("data-filter-group"));if(!target)return;
 group.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){
  group.querySelectorAll("button").forEach(function(x){x.classList.remove("on");});b.classList.add("on");
  var f=b.getAttribute("data-filter");
  target.querySelectorAll("[data-cat]").forEach(function(card){card.classList.toggle("hidden",f!=="all"&&(card.getAttribute("data-cat")||"").split(" ").indexOf(f)<0);});
 });});});
function waLink(text){return "https://wa.me/"+WA+"?text="+encodeURIComponent(text);}
/* Planner */
var planner=document.getElementById("planner");
if(planner){
 var ids=["p-len","p-wid","p-unit","p-facing","p-road","p-floors","p-type","p-cover","p-rooms","p-park","p-balcony","p-style"];
 function val(id){var e=document.getElementById(id);return e?e.value:"";}
 function calc(){
  var len=Math.max(0,parseFloat(val("p-len"))||0),wid=Math.max(0,parseFloat(val("p-wid"))||0),unit=val("p-unit");
  var f=unit==="m"?10.7639:1;var area=len*wid*f;
  var cover=Math.min(100,Math.max(0,parseFloat(val("p-cover"))||0));
  var ground=area*cover/100,open=area-ground,floors=parseInt(val("p-floors"))||1;
  var built=ground*floors;
  function set(id,v){var e=document.getElementById(id);if(e)e.textContent=v;}
  var sq=t("sq ft","वर्ग फुट");
  set("r-area",area?Math.round(area).toLocaleString("en-IN")+" "+sq:"—");
  set("r-ground",area?Math.round(ground).toLocaleString("en-IN")+" "+sq:"—");
  set("r-open",area?Math.round(open).toLocaleString("en-IN")+" "+sq:"—");
  set("r-built",area?Math.round(built).toLocaleString("en-IN")+" "+sq:"—");
  var summary={length:val("p-len"),width:val("p-wid"),unit:unit,facing:val("p-facing"),road:val("p-road"),floors:val("p-floors"),type:val("p-type"),coverage:cover,rooms:val("p-rooms"),parking:val("p-park"),balcony:val("p-balcony"),style:val("p-style"),area:Math.round(area),ground:Math.round(ground),open:Math.round(open),built:Math.round(built)};
  localStorage.setItem("ash-planner",JSON.stringify(summary));
  var msg=t("Hello ASHSUTWR_, I used the Smart Project Planner.\n","नमस्ते ASHSUTWR_, मैंने स्मार्ट प्रोजेक्ट प्लानर का उपयोग किया।\n")+
   t("Plot: ","प्लॉट: ")+summary.length+" x "+summary.width+" "+unit+" ("+summary.area+" sq ft)\n"+
   t("Facing: ","दिशा: ")+summary.facing+" | "+t("Road: ","सड़क: ")+summary.road+"\n"+
   t("Floors: ","मंज़िलें: ")+summary.floors+" | "+t("Type: ","प्रकार: ")+summary.type+"\n"+
   t("Ground coverage assumed: ","माना गया ग्राउंड कवरेज: ")+summary.coverage+"% | "+t("Approx built-up: ","अनुमानित निर्मित क्षेत्र: ")+summary.built+" sq ft\n"+
   t("Rooms needed: ","आवश्यक कमरे: ")+summary.rooms+"\n"+t("Parking: ","पार्किंग: ")+summary.parking+" | "+t("Balcony: ","बालकनी: ")+summary.balcony+"\n"+
   t("Preferred style: ","पसंदीदा शैली: ")+summary.style;
  var a=document.getElementById("p-wa");if(a)a.href=waLink(msg);
 }
 ids.forEach(function(id){var e=document.getElementById(id);if(e){e.addEventListener("input",calc);e.addEventListener("change",calc);}});
 document.addEventListener("langchange",calc);calc();
}
/* Enquiry multi-step */
var enq=document.getElementById("enquiry");
if(enq){
 var steps=[].slice.call(enq.querySelectorAll(".estep")),cur=0;
 var saved=JSON.parse(localStorage.getItem("ash-planner")||"null");
 if(saved){var d=document.getElementById("e-desc");if(d&&!d.value){d.value=t("Planner summary: plot ","प्लानर सारांश: प्लॉट ")+saved.length+"x"+saved.width+" "+saved.unit+", "+saved.area+" sq ft, "+saved.floors+t(" floors, style "," मंज़िलें, शैली ")+saved.style+".";}
  var pl=document.getElementById("e-plot");if(pl&&!pl.value)pl.value=saved.length+" x "+saved.width+" "+saved.unit;}
 function show(n){cur=n;steps.forEach(function(s,i){s.classList.toggle("hidden",i!==n);});
  var bar=document.getElementById("e-prog");if(bar)bar.style.width=((n+1)/steps.length*100)+"%";
  var lab=document.getElementById("e-step-label");if(lab)lab.textContent=t("Step ","चरण ")+(n+1)+" / "+steps.length;
  if(n===steps.length-1)buildSummary();}
 function field(id){var e=document.getElementById(id);return e?e.value.trim():"";}
 function validStep(n){
  var ok=true;steps[n].querySelectorAll("[required],input[type=email]").forEach(function(e){
   var bad=(e.hasAttribute("required")&&!e.value.trim())||(e.type==="email"&&e.value.trim()&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.value))||(e.id==="e-phone"&&!/^[6-9]\d{9}$/.test(e.value.replace(/\D/g,"").replace(/^91(?=\d{10}$)/,"").replace(/^0(?=\d{10}$)/,"")));
   e.setAttribute("aria-invalid",bad);if(bad)ok=false;});
  var err=steps[n].querySelector(".err");if(err)err.classList.toggle("hidden",ok);return ok;}
 function services(){return [].slice.call(enq.querySelectorAll("input[name=svc]:checked")).map(function(c){return c.value;}).join(", ");}
 function summaryText(){
  return t("Hello, new project enquiry.\n","नमस्ते, नई परियोजना पूछताछ।\n")+
  t("Name: ","नाम: ")+field("e-name")+"\n"+t("WhatsApp: ","व्हाट्सएप: ")+field("e-phone")+"\n"+
  (field("e-email")?t("Email: ","ईमेल: ")+field("e-email")+"\n":"")+
  t("City: ","शहर: ")+field("e-city")+", "+field("e-state")+"\n"+
  t("Enquiry for: ","पूछताछ किसके लिए: ")+field("e-brand")+"\n"+
  t("Project category: ","परियोजना श्रेणी: ")+field("e-cat")+"\n"+
  t("Plot: ","प्लॉट: ")+field("e-plot")+" | "+t("Facing: ","दिशा: ")+field("e-facing")+" | "+t("Floors: ","मंज़िलें: ")+field("e-floors")+"\n"+
  t("Services needed: ","आवश्यक सेवाएँ: ")+services()+"\n"+
  t("Preferred style: ","पसंदीदा शैली: ")+field("e-style")+"\n"+
  t("Details: ","विवरण: ")+field("e-desc");}
 function buildSummary(){var s=document.getElementById("e-summary");if(s)s.textContent=summaryText();
  var a=document.getElementById("e-wa");if(a)a.href=waLink(summaryText());}
 enq.querySelectorAll("[data-next]").forEach(function(b){b.addEventListener("click",function(){if(validStep(cur))show(Math.min(cur+1,steps.length-1));});});
 enq.querySelectorAll("[data-back]").forEach(function(b){b.addEventListener("click",function(){show(Math.max(cur-1,0));});});
 document.addEventListener("langchange",function(){show(cur);});show(0);
}
/* Reviews */
var revForm=document.getElementById("review-form");
if(revForm){
 revForm.addEventListener("submit",function(e){e.preventDefault();
  function f(id){var x=document.getElementById(id);return x?x.value.trim():"";}
  if(!f("rv-name")||!f("rv-city")||!f("rv-text")||!document.getElementById("rv-consent").checked){
   document.getElementById("rv-err").classList.remove("hidden");return;}
  var msg=t("Hello, I would like to submit a client review for approval.\n","नमस्ते, मैं अनुमोदन के लिए ग्राहक समीक्षा भेजना चाहता/चाहती हूँ।\n")+
   t("Name: ","नाम: ")+f("rv-name")+"\n"+t("City/State: ","शहर/राज्य: ")+f("rv-city")+"\n"+
   t("Project category: ","परियोजना श्रेणी: ")+f("rv-cat")+"\n"+t("Rating: ","रेटिंग: ")+f("rv-rating")+"/5\n"+
   t("Experience: ","अनुभव: ")+f("rv-text")+"\n"+
   t("I consent to publication after verification and approval.","सत्यापन और अनुमोदन के बाद प्रकाशन के लिए मेरी सहमति है।");
  window.open(waLink(msg),"_blank","noopener");});
}
/* Reviews: render genuine published reviews from assets/reviews.json */
var revGrid=document.getElementById("rev-grid");
if(revGrid){fetch("assets/reviews.json").then(function(r){return r.json();}).then(function(d){
 (d.reviews||[]).filter(function(r){return r.approved&&r.verified&&r.consent;}).forEach(function(r){
  var card=document.createElement("article");card.className="card";card.setAttribute("data-cat",r.category||"verified");
  card.innerHTML='<div class="pad"><span class="tag">Verified review</span><h3></h3><p class="stars"></p><p class="body"></p><p class="mut meta"></p></div>';
  card.querySelector("h3").textContent=r.client_name||"Client";
  card.querySelector(".stars").textContent="★".repeat(r.rating||0)+"☆".repeat(5-(r.rating||0));
  card.querySelector(".body").textContent=r.body||"";
  card.querySelector(".meta").textContent=[r.city,r.state,r.category,r.review_date].filter(Boolean).join(" · ");
  revGrid.appendChild(card);});}).catch(function(){});}
/* ASH AI guided assistant (honest: rule-based, no AI backend connected) */
var chat=document.getElementById("ash-chat");
if(chat){
 var log=chat.querySelector(".log"),input=chat.querySelector("input"),state={step:0,data:{}};
 function add(text,me,sys){var d=document.createElement("div");d.className="msg"+(me?" me":"")+(sys?" sys":"");d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;}
 function bot(text){var ty=add(t("ASH AI is typing…","ASH AI लिख रहा है…"),false,true);ty.classList.add("typing");
  setTimeout(function(){ty.remove();add(text);},450);}
 var KB=[
  {k:["elevation","front","3d","एलिवेशन","सामने"],en:"For a 3D front elevation we first need plot width, floors, facing and the style you like (modern, contemporary, neo-classical or traditional Indian). You will see front, side and night views in discussion before finalising. Shall I collect your plot details for a WhatsApp enquiry?",hi:"3D फ्रंट एलिवेशन के लिए हमें पहले प्लॉट की चौड़ाई, मंज़िलें, दिशा और आपकी पसंदीदा शैली (आधुनिक, समकालीन, नव-शास्त्रीय या पारंपरिक भारतीय) चाहिए। अंतिम रूप से पहले सामने, बगल और रात के दृश्य चर्चा में दिखाए जाते हैं। क्या मैं व्हाट्सएप पूछताछ के लिए आपके प्लॉट का विवरण ले लूँ?"},
  {k:["floor plan","plan","naksha","नक्शा","प्लान"],en:"A good floor plan starts with plot size, road side, family needs, rooms, parking, light and ventilation. Share your plot length and width and I will prepare a summary for the team.",hi:"अच्छा फ्लोर प्लान प्लॉट के आकार, सड़क की ओर, परिवार की ज़रूरतों, कमरों, पार्किंग, रोशनी और हवा से शुरू होता है। अपने प्लॉट की लंबाई और चौड़ाई बताइए, मैं टीम के लिए सारांश तैयार कर दूँगा।"},
  {k:["electrical","bijli","बिजली","switch"],en:"Electrical planning decides switchboards, light points, fan/AC points, DB and load distribution on the drawing itself, so walls are not cut later. Project-specific load decisions are confirmed by the human team.",hi:"इलेक्ट्रिकल प्लानिंग में स्विचबोर्ड, लाइट पॉइंट, पंखा/AC पॉइंट, DB और लोड वितरण ड्राइंग पर ही तय होता है, ताकि बाद में दीवारें न काटनी पड़ें। परियोजना-विशेष लोड निर्णय मानव टीम द्वारा पुष्ट किए जाते हैं।"},
  {k:["plumbing","pipe","पाइप","पानी","bathroom"],en:"Plumbing planning fixes shaft position, drain slopes, water supply lines and bathroom/kitchen points before construction, which prevents leakage and rework. Share your floor plan stage and I will note it for the team.",hi:"प्लंबिंग प्लानिंग में शाफ्ट की स्थिति, ड्रेन ढलान, पानी की आपूर्ति लाइनें और बाथरूम/रसोई पॉइंट निर्माण से पहले तय होते हैं, जिससे रिसाव और दोबारा काम बचता है। अपने फ्लोर प्लान की स्थिति बताइए, मैं टीम के लिए नोट कर दूँगा।"},
  {k:["balaji","बलाजी"],en:"BALAJI ENTERPRISES is a separate associated business identity on this website. Its service scope is confirmed directly with you before any commitment, so please mention Balaji Enterprises in your WhatsApp message and the team will take it forward on that basis.",hi:"BALAJI ENTERPRISES इस वेबसाइट पर एक अलग संबंधित व्यावसायिक पहचान है। इसकी सेवा-सीमा किसी भी प्रतिबद्धता से पहले आपसे सीधे पुष्ट की जाती है, इसलिए कृपया अपने व्हाट्सएप संदेश में Balaji Enterprises का उल्लेख करें, टीम उसी आधार पर आगे बढ़ेगी।"},
  {k:["price","cost","charge","rate","कीमत","खर्च","दाम"],en:"We do not publish fixed rates, because scope depends on your plot, floors and services needed. Share your requirements and the team will discuss scope clearly on WhatsApp before any commitment.",hi:"हम निश्चित दरें प्रकाशित नहीं करते, क्योंकि कार्य-सीमा आपके प्लॉट, मंज़िलों और आवश्यक सेवाओं पर निर्भर करती है। अपनी आवश्यकताएँ साझा करें, टीम किसी भी प्रतिबद्धता से पहले व्हाट्सएप पर कार्य-सीमा स्पष्ट रूप से चर्चा करेगी।"},
  {k:["vastu","वास्तु"],en:"Tell us your plot facing and which rooms matter most to your family; planning options and trade-offs are discussed openly with the team rather than promised blindly.",hi:"हमें अपने प्लॉट की दिशा और परिवार के लिए सबसे महत्वपूर्ण कमरे बताइए; प्लानिंग विकल्पों और उनके लाभ-हानि पर टीम के साथ खुलकर चर्चा होती है, अंधा वादा नहीं किया जाता।"}
 ];
 function startEnquiry(){state.step=1;bot(t("Let us collect your project details. What is your plot length and width (for example 30 x 50 ft)?","आइए आपके प्रोजेक्ट का विवरण लेते हैं। आपके प्लॉट की लंबाई और चौड़ाई क्या है (उदाहरण 30 x 50 फुट)?"));}
 function handle(text){
  var low=text.toLowerCase();
  if(state.step===1){state.data.plot=text;state.step=2;bot(t("Which direction does the plot face, and on which side is the road?","प्लॉट किस दिशा में है और सड़क किस ओर है?"));return;}
  if(state.step===2){state.data.facing=text;state.step=3;bot(t("How many floors are you planning, and which rooms do you need?","आप कितनी मंज़िलों की योजना बना रहे हैं और आपको कौन से कमरे चाहिए?"));return;}
  if(state.step===3){state.data.rooms=text;state.step=4;bot(t("Which style do you prefer — modern, contemporary, neo-classical or traditional Indian? And which service do you need first?","आप कौन सी शैली पसंद करते हैं — आधुनिक, समकालीन, नव-शास्त्रीय या पारंपरिक भारतीय? और आपको सबसे पहले कौन सी सेवा चाहिए?"));return;}
  if(state.step===4){state.data.style=text;state.step=0;
   var msg=t("Hello ASHSUTWR_, enquiry via ASH AI guided assistant.\n","नमस्ते ASHSUTWR_, ASH AI गाइडेड असिस्टेंट के माध्यम से पूछताछ।\n")+
    t("Plot: ","प्लॉट: ")+state.data.plot+"\n"+t("Facing/road: ","दिशा/सड़क: ")+state.data.facing+"\n"+
    t("Floors/rooms: ","मंज़िलें/कमरे: ")+state.data.rooms+"\n"+t("Style/service: ","शैली/सेवा: ")+state.data.style;
   bot(t("Your enquiry summary is ready. Tap the WhatsApp button below to send it to the team — nothing is submitted anywhere else.","आपकी पूछताछ का सारांश तैयार है। इसे टीम को भेजने के लिए नीचे व्हाट्सएप बटन दबाएँ — यह कहीं और जमा नहीं होता।"));
   var a=document.createElement("a");a.className="btn wa";a.href=waLink(msg);a.target="_blank";a.rel="noopener";
   a.textContent=t("Send summary on WhatsApp","व्हाट्सएप पर सारांश भेजें");
   var wrap=document.createElement("div");wrap.appendChild(a);log.appendChild(wrap);log.scrollTop=log.scrollHeight;return;}
  if(/enquiry|start|begin|शुरू|पूछताछ/.test(low)){startEnquiry();return;}
  for(var i=0;i<KB.length;i++){for(var j=0;j<KB[i].k.length;j++){if(low.indexOf(KB[i].k[j])>-1){bot(lang==="hi"?KB[i].hi:KB[i].en);return;}}}
  bot(t("I can guide you on floor plans, 3D elevations, electrical/plumbing planning and styles, and prepare a WhatsApp enquiry. Type 'start enquiry' or ask about a topic. For project-specific decisions, the human team confirms everything on WhatsApp.","मैं फ्लोर प्लान, 3D एलिवेशन, इलेक्ट्रिकल/प्लंबिंग प्लानिंग और शैलियों पर मार्गदर्शन कर सकता हूँ और व्हाट्सएप पूछताछ तैयार कर सकता हूँ। 'पूछताछ शुरू करें' लिखें या किसी विषय पर पूछें। परियोजना-विशेष निर्णयों की पुष्टि मानव टीम व्हाट्सएप पर करती है।"));
 }
 function send(){var v=input.value.trim();if(!v)return;add(v,true);input.value="";handle(v);}
 chat.querySelector("[data-send]").addEventListener("click",send);
 input.addEventListener("keydown",function(e){if(e.key==="Enter")send();});
 chat.querySelectorAll(".chips button").forEach(function(b){b.addEventListener("click",function(){
   var q=b.getAttribute(lang==="hi"?"data-q-hi":"data-q")||b.textContent;add(q,true);handle(q);});});
 function welcome(){log.innerHTML="";add(t("Namaste, I am ASH AI — currently a guided enquiry assistant. A live AI backend is not connected yet, so I answer from approved guidance and prepare your enquiry for WhatsApp. How can I help?","नमस्ते, मैं ASH AI हूँ — वर्तमान में एक गाइडेड पूछताछ असिस्टेंट। लाइव AI बैकएंड अभी जुड़ा नहीं है, इसलिए मैं अनुमोदित मार्गदर्शन से उत्तर देता हूँ और आपकी पूछताछ व्हाट्सएप के लिए तैयार करता हूँ। मैं कैसे मदद कर सकता हूँ?"));}
 document.addEventListener("langchange",function(){add(t("Language switched. Your conversation continues.","भाषा बदल गई। आपकी बातचीत जारी है।"),false,true);});welcome();
}
applyLang(lang);
})();
