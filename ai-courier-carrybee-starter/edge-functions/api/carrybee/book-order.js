import { cbRequest, cbData, json } from "../../../shared/carrybee.js";
export async function onRequestPost(context) {
  try {
    const b=await context.request.json();
    const required=["store_id","delivery_type","product_type","recipient_phone","recipient_name","recipient_address","item_weight"];
    const missing=required.filter(k=>b[k]===undefined || b[k]===null || b[k]==="");
    if(missing.length) return json({error:true,message:"Missing required fields: "+missing.join(", ")},400);
    if(![1,2].includes(Number(b.delivery_type))) return json({error:true,message:"delivery_type must be 1 (Normal) or 2 (Express)."},400);
    if(![1,2,3].includes(Number(b.product_type))) return json({error:true,message:"product_type must be 1 (Parcel), 2 (Book), or 3 (Document)."},400);
    const payload={
      store_id:String(b.store_id),
      delivery_type:Number(b.delivery_type), product_type:Number(b.product_type),
      recipient_phone:String(b.recipient_phone), recipient_name:String(b.recipient_name),
      recipient_address:String(b.recipient_address), item_weight:Number(b.item_weight),
      item_quantity:b.item_quantity===undefined?1:Number(b.item_quantity),
      collectable_amount:b.collectable_amount===undefined?0:Number(b.collectable_amount),
      is_closed_box:Boolean(b.is_closed_box), is_exchange:Boolean(b.is_exchange)
    };
    if(b.merchant_order_id) payload.merchant_order_id=String(b.merchant_order_id).slice(0,49);
    for(const k of ["recipient_secendary_phone","city_id","zone_id","area_id","special_instruction","product_description"])
      if(b[k]!==undefined && b[k]!==null && b[k]!=="") payload[k]=b[k];
    const data=await cbRequest(context,"/api/v2/orders",{method:"POST",body:payload});
    return json({success:true,data:cbData(data),environment:(context.env?.CARRYBEE_BASE_URL||"https://developers.carrybee.com").includes("sandbox.carrybee.com")?"sandbox":"production"});
  } catch(e){return json({error:true,message:e.message,details:e.details||null},e.status||502);}
}
