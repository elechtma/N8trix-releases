// Static, top-level HTTPS helper for the HTTP setup page and local dashboards.
// No coordinates in URLs, storage, requests to this site or unaddressed messages.
'use strict';
const el=id=>document.getElementById(id);
let receiver='',reading=null;
function localCaller(origin){
 let u;
 try{u=new URL(origin)}catch{return false}
 if(u.protocol!=='http:')return false;
 const h=u.hostname;
 if(['n8trix.local','digiframe.local','homeassistant.local','homeassistant'].includes(h))return true;
 if(!/^\d+\.\d+\.\d+\.\d+$/.test(h))return false;
 const [a,b]=h.split('.').map(Number);
 return a===10||(a===192&&b===168)||(a===172&&b>=16&&b<=31)||(a===100&&b>=64&&b<=127);
}
function unavailable(){
 el('notice').textContent='Open this page from Use my location in N8trix. You can also choose a city or enter coordinates manually.';
 for(const k of ['find','use','target','reading','privacy','explain'])el(k).hidden=true;
}
function finish(data){
 if(receiver&&opener&&!opener.closed)opener.postMessage(data,receiver);
 reading=null;
 el('coords').textContent='';
 el('use').hidden=el('reading').hidden=el('find').hidden=el('cancel').hidden=true;
 el('notice').textContent='Return to N8trix to continue.';
 window.close();
}
function receive(e){
 if(receiver||e.source!==opener||e.data!=='n8trix.location.request')return;
 if(!localCaller(e.origin)){unavailable();return}
 receiver=e.origin;
 el('address').textContent=receiver;
 el('notice').textContent='';
 el('target').hidden=el('find').hidden=el('cancel').hidden=false;
}
if(!window.isSecureContext||!opener||window.top!==window.self||!navigator.geolocation)unavailable();
else{
 window.addEventListener('message',receive);
 // Only a fixed readiness signal. The reply supplies the requesting origin.
 opener.postMessage('n8trix.location.ready','*');
 setTimeout(()=>{if(!receiver)unavailable()},10000);
}
el('find').onclick=()=>{
 if(!receiver||!opener||opener.closed){unavailable();return}
 el('find').disabled=true;
 el('notice').textContent='Finding your location…';
 function failed(e){
  el('notice').textContent=e.code===1?'Permission denied. Cancel to use a city or enter coordinates.':'Couldn’t find your location. Try again or cancel.';
  el('find').textContent='Try again';el('find').disabled=false;
 }
 try{
  navigator.geolocation.getCurrentPosition(({coords})=>{
   const {latitude,longitude,accuracy}=coords;
   if(!Number.isFinite(latitude)||Math.abs(latitude)>90||!Number.isFinite(longitude)||Math.abs(longitude)>180||
      !Number.isFinite(accuracy)||accuracy<0){failed({});return}
   reading={type:'n8trix.location.result',latitude:+latitude.toFixed(5),longitude:+longitude.toFixed(5),accuracy:Math.round(accuracy)};
   el('coords').textContent=latitude.toFixed(5)+', '+longitude.toFixed(5);
   el('accuracy').textContent='Estimated accuracy · '+Math.max(1,reading.accuracy)+' m';
   el('notice').textContent='';el('find').hidden=true;
   el('reading').hidden=el('use').hidden=false;
  },failed,{enableHighAccuracy:true,maximumAge:0,timeout:15000});
 }catch{failed({})}
};
el('use').onclick=()=>{if(reading)finish(reading)};
el('cancel').onclick=()=>finish('n8trix.location.cancel');
