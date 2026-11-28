import { cbRequest, cbData, json } from "../../../shared/carrybee.js";
export async function onRequestGet(context) {
  try { const data=await cbRequest(context,"/api/v2/stores"); return json({success:true,data:cbData(data)}); }
  catch(e){return json({error:true,message:e.message,details:e.details||null},e.status||502);}
}
