import { cbRequest, cbData, json } from "../../../shared/carrybee.js";
export async function onRequestPost(context) {
  try {
    const body=await context.request.json();
    if(typeof body.address!=="string" || body.address.trim().length<10) return json({error:true,message:"Address must contain at least 10 characters."},400);
    const data=await cbRequest(context,"/api/v2/address-details",{method:"POST",body:{query:body.address.trim()}});
    return json({success:true,data:cbData(data)});
  } catch(e){return json({error:true,message:e.message,details:e.details||null},e.status||502);}
}
