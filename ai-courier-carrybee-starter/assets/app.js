const $ = (id) => document.getElementById(id);
const notice = (message, error=false) => { const el=$('notice'); el.textContent=message; el.className='notice'+(error?' error':''); };
const show = (data) => $('result').textContent = JSON.stringify(data,null,2);
async function api(path, options={}) {
  const res = await fetch(path,{...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
  const data = await res.json().catch(()=>({error:true,message:'Server returned non-JSON response'}));
  if(!res.ok || data.error===true) throw new Error(data.message || `HTTP ${res.status}`);
  return data;
}
function value(id){return $(id).value.trim()}
function numeric(id){const v=value(id);return v===''?undefined:Number(v)}
function fillForm(o){
  for(const k of ['recipient_name','recipient_phone','recipient_address','collectable_amount','item_weight','item_quantity','product_description','city_id','zone_id','area_id','special_instruction']){
    if(o[k]!==undefined && o[k]!==null) $(k).value=o[k];
  }
}
$('parseBtn').addEventListener('click',async()=>{
  if(!value('rawText')) return notice('আগে customer order text paste করো।',true);
  $('parseBtn').disabled=true; notice('Gemini অর্ডারের তথ্য সাজাচ্ছে…');
  try{const r=await api('/api/ai/parse-order',{method:'POST',body:JSON.stringify({text:value('rawText')})});fillForm(r.data);show(r);notice('তথ্য সাজানো হয়েছে। এবার প্রতিটি field যাচাই করো।');}
  catch(e){notice(e.message,true);show({error:true,message:e.message});}
  finally{$('parseBtn').disabled=false;}
});
$('storesBtn').addEventListener('click',async()=>{
  $('storesBtn').disabled=true;
  try{const r=await api('/api/carrybee/stores');const stores=r.data?.stores||[];const sel=$('store_id');sel.innerHTML='<option value="">Pickup store select করো</option>';stores.forEach(s=>{const op=document.createElement('option');op.value=s.id;op.textContent=`${s.name||s.id}${s.is_default_pickup_store?' · Default':''}`;sel.appendChild(op)});show(r);notice(`${stores.length}টি store পাওয়া গেছে।`);}
  catch(e){notice(e.message,true);show({error:true,message:e.message});}
  finally{$('storesBtn').disabled=false;}
});
$('resolveBtn').addEventListener('click',async()=>{
  const address=value('recipient_address');if(address.length<10)return notice('কমপক্ষে ১০ অক্ষরের সম্পূর্ণ ঠিকানা দাও।',true);
  $('resolveBtn').disabled=true;
  try{const r=await api('/api/carrybee/resolve-address',{method:'POST',body:JSON.stringify({address})});if(r.data?.city_id)$('city_id').value=r.data.city_id;if(r.data?.zone_id)$('zone_id').value=r.data.zone_id;show(r);notice('CarryBee address lookup response এসেছে। Area ID থাকলে সেটিও যাচাই করে দাও।');}
  catch(e){notice(e.message,true);show({error:true,message:e.message});}
  finally{$('resolveBtn').disabled=false;}
});
$('bookBtn').addEventListener('click',async()=>{
  const payload={store_id:value('store_id'),delivery_type:Number(value('delivery_type')),product_type:Number(value('product_type')),recipient_phone:value('recipient_phone'),recipient_name:value('recipient_name'),recipient_address:value('recipient_address'),item_weight:numeric('item_weight'),item_quantity:numeric('item_quantity'),collectable_amount:numeric('collectable_amount')??0,product_description:value('product_description'),special_instruction:value('special_instruction'),city_id:numeric('city_id'),zone_id:numeric('zone_id'),area_id:numeric('area_id')};
  const missing=['store_id','recipient_phone','recipient_name','recipient_address','item_weight'].filter(k=>!payload[k]);
  if(missing.length)return notice('এই তথ্যগুলো পূরণ করো: '+missing.join(', '),true);
  if(!confirm('তুমি কি নিশ্চিত যে এই তথ্য CarryBee PRODUCTION-এ পাঠাবে? এতে বাস্তব shipment booking তৈরি হতে পারে।'))return;
  $('bookBtn').disabled=true;notice('CarryBee Production-এ booking request পাঠানো হচ্ছে…');
  try{const r=await api('/api/carrybee/book-order',{method:'POST',body:JSON.stringify(payload)});show(r);const id=r.data?.order?.consignment_id||r.data?.consignment_id;if(id)$('trackingId').value=id;notice('CarryBee API response সফলভাবে এসেছে। Response-এ consignment ID থাকলে সেটি tracking-এ বসানো হয়েছে।');}
  catch(e){notice(e.message,true);show({error:true,message:e.message});}
  finally{$('bookBtn').disabled=false;}
});
$('trackBtn').addEventListener('click',async()=>{
  const id=value('trackingId');if(!id)return notice('Consignment ID দাও।',true);
  $('trackBtn').disabled=true;
  try{const r=await api('/api/carrybee/tracking?id='+encodeURIComponent(id));show(r);notice('Tracking response পাওয়া গেছে।');}
  catch(e){notice(e.message,true);show({error:true,message:e.message});}
  finally{$('trackBtn').disabled=false;}
});
