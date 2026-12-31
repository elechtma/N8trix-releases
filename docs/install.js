import {Transport,ESPLoader} from './esptool.js';
import {release} from './release.js';
const el=id=>document.getElementById(id);
const note=text=>el('status').textContent=text;
const install=el('install'),progress=document.querySelector('progress');
const kiosk=!!navigator.serial?.requestPort&&!!globalThis.crypto?.subtle&&window.isSecureContext;

function confirmBoard(){
 const dialog=el('approve');
 dialog.returnValue='cancel';
 return new Promise(resolve=>{
   dialog.onclose=()=>resolve(dialog.returnValue==='install');
   dialog.showModal();
 });
}
async function loadFactory(){
 const result=await fetch(release.file,{cache:'no-store',credentials:'omit',redirect:'error'});
 if(!result.ok)throw Error('Could not download the installer. Try again.');
 const image=new Uint8Array(await result.arrayBuffer());
 const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',image)),b=>b.toString(16).padStart(2,'0')).join('');
 if(sha!==release.sha256 ||image.length!==16777216 ||
     [0,0x10000].some(at=>image[at]!==233||image[at+12]!==9||image[at+13]!==0))
   throw Error('The installation file failed its check. Reload this page.');
 return image;
}
async function compatible(loader){
 if(loader.chip.CHIP_NAME!=='ESP32-S3'||loader.secureDownloadMode)throw Error('Select an ESP32-S3 N16R8 development board.');
 const security=await loader.getSecurityInfo();
 if(security.parsedFlags.SECURE_BOOT_EN||security.parsedFlags.SECURE_DOWNLOAD_ENABLE||security.flashCryptCnt!==0)
   throw Error('The selected board has flash protections. Choose a blank development board.');
 if(await loader.detectFlashSize()!=='16MB'||await loader.chip.getPsramCap(loader)!==1)
   throw Error('Expected 16 MB flash and 8 MB PSRAM. Check that you selected the N16R8 board.');
}
function preventClose(event){event.preventDefault();event.returnValue=''}
async function run(){
 let transport,loader,writing=false,verified=false;
 install.disabled=true;progress.hidden=true;progress.value=0;
 try{
  note('Select your board from the browser’s device list, then click Connect.');
  const port=await navigator.serial.requestPort();
  note('Checking the installation file…');
  const image=await loadFactory();
  note('Checking the connected board…');
  transport=new Transport(port);
  const terminal={clean(){},write(){},writeLine(){}};
  loader=new ESPLoader({transport,baudrate:460800,terminal});
  await loader.main();
  await compatible(loader);
  if(!await confirmBoard()){note('Cancelled. Nothing was written.');return}
  addEventListener('beforeunload',preventClose);
  writing=true;progress.hidden=false;
  note('Installing N8trix. Keep the USB cable connected.');
  // This merged image covers the entire 16 MiB chip. esptool-js verifies
  // the complete written region before writeFlash resolves on this S3.
  await loader.writeFlash({fileArray:[{data:image,address:0}],flashSize:'keep',flashMode:'keep',
   flashFreq:'keep',eraseAll:false,compress:true,reportProgress:(_,n,total)=>{
     progress.value=Math.floor(n*100/total);
     note(progress.value<100?'Installing · '+progress.value+'% · Keep USB connected.':'Verifying the clock…');
   }});
  verified=true;progress.value=100;
  note('Verified. Restarting your clock…');
  try {await loader.after('hard_reset');note('N8trix installed and verified.')}
  catch{note('Verified. Tap RESET to start N8trix.')}
  el('handoff').hidden=false;el('warning').hidden=true;install.hidden=true;
  el('handoff').scrollIntoView({block:'nearest'});
 }catch(error){
   note(writing?'Couldn’t verify the installation. Keep the board connected. Hold BOOT, tap RESET, release BOOT and try again.':
     error.name==='NotFoundError'?'No board selected. Nothing was erased.':(error.message||'Check USB and try again.')+' Nothing was written.');
 }finally{
   removeEventListener('beforeunload',preventClose);
   if(loader&&!writing&&loader.chip)try{await loader.after('hard_reset')}catch{}
   if(transport)try{await transport.disconnect()}catch{}
   if(!verified){progress.hidden=true;install.disabled=false}
 }
}
el('version').textContent='N8trix '+release.version+' · '+release.starter+' starter GIFs';
if(kiosk){install.disabled=false;install.onclick=run;note('When your browser shows its device list, select your board and click Connect.')}
else note('Open this page in Chrome or Edge on a computer and allow USB access.');
