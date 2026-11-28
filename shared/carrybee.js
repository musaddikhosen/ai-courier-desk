export function json(data,status=200){
  return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8"}});
}
export async function cbRequest(context,path,options={}){
  const env=context.env||{};
  const id=env.CARRYBEE_CLIENT_ID, secret=env.CARRYBEE_CLIENT_SECRET, clientContext=env.CARRYBEE_CLIENT_CONTEXT;
  if(!id||!secret||!clientContext) {
    const e=new Error("CarryBee credentials are not configured. Add CARRYBEE_CLIENT_ID, CARRYBEE_CLIENT_SECRET and CARRYBEE_CLIENT_CONTEXT in EdgeOne Environment Variables.");
    e.status=503; throw e;
  }
  const base=(env.CARRYBEE_BASE_URL||"https://developers.carrybee.com").replace(/\/+$/,"");
  if(base!=="https://developers.carrybee.com" && base!=="https://sandbox.carrybee.com") {
    const e=new Error("Unsupported CarryBee base URL. Use https://developers.carrybee.com for Production.");
    e.status=400; throw e;
  }
  const headers={"Client-ID":id,"Client-Secret":secret,"Client-Context":clientContext};
  if(options.body) headers["content-type"]="application/json";
  const response=await fetch(base+path,{method:options.method||"GET",headers,body:options.body?JSON.stringify(options.body):undefined});
  const data=await response.json().catch(()=>({message:"CarryBee returned a non-JSON response"}));
  if(!response.ok || data.error===true) {
    const e=new Error(data.message||`CarryBee API returned HTTP ${response.status}`);
    e.status=response.status; e.details=data; throw e;
  }
  return data;
}
export function cbData(response){
  return response && Object.prototype.hasOwnProperty.call(response,"data") ? response.data : response;
}
