import { cbRequest, cbData, json } from "../../../shared/carrybee.js";
export async function onRequestGet(context) {
  try {
    const id=new URL(context.request.url).searchParams.get("id");
    if(!id || id.trim().length<3) return json({error:true,message:"A valid consignment ID is required."},400);
    const data=await cbRequest(context,`/api/v2/orders/${encodeURIComponent(id.trim())}/details`);
    return json({success:true,data:cbData(data)});
  } catch(e){return json({error:true,message:e.message,details:e.details||null},e.status||502);}
}
