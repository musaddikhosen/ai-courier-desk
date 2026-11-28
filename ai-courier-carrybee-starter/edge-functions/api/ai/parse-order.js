function json(data, status=200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });
}
export async function onRequestPost(context) {
  try {
    const { text } = await context.request.json();
    if (typeof text !== "string" || text.trim().length < 5) return json({error:true,message:"Order text is required."},400);
    const key = context.env.GEMINI_API_KEY;
    if (!key) return json({error:true,message:"GEMINI_API_KEY is not configured in EdgeOne environment variables."},503);
    const model = "gemini-3.5-flash-lite";
    const prompt = `Extract courier order details from the customer message. Do not invent missing information. Return ONLY valid JSON with keys recipient_name, recipient_phone, recipient_address, collectable_amount, item_weight, item_quantity, product_description, special_instruction. Use null for unknown fields. Amount is integer Bangladeshi Taka; weight is integer grams (if not stated use null); quantity integer or null. Keep address exactly as supplied, do not infer city/zone IDs. Message:\n${text}`;
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, {
      method:"POST",
      headers:{"content-type":"application/json"},
      body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",temperature:0.1}})
    });
    const raw = await response.json();
    if (!response.ok) return json({error:true,message:raw.error?.message || "Gemini request failed",details:raw},response.status);
    const output = raw.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("") || "";
    let parsed;
    try { parsed = JSON.parse(output); } catch { return json({error:true,message:"Gemini did not return valid JSON.",raw:output},502); }
    return json({success:true,data:parsed,model});
  } catch (e) { return json({error:true,message:e.message || "Unexpected server error"},500); }
}
