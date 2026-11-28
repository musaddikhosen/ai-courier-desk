# AI Courier Desk — Gemini 3.5 Flash-Lite + CarryBee Production

এই build-এ আগের UI ও workflow রাখা হয়েছে। Gemini model অপরিবর্তিত: `gemini-3.5-flash-lite`। CarryBee API-এর default base URL Production: `https://developers.carrybee.com`।

## Environment Variables (EdgeOne → Project → Environment Variables)

নিচের পাঁচটি variable হুবহু যোগ করবে। সবগুলো server-side environment variables হিসেবে রাখবে; GitHub বা browser code-এ secret দেবে না।

| Name | Value |
|---|---|
| `GEMINI_API_KEY` | Google AI Studio থেকে পাওয়া Gemini API key |
| `CARRYBEE_BASE_URL` | `https://developers.carrybee.com` |
| `CARRYBEE_CLIENT_ID` | CarryBee Production Client-ID |
| `CARRYBEE_CLIENT_SECRET` | CarryBee Production Client-Secret |
| `CARRYBEE_CLIENT_CONTEXT` | CarryBee Production Client-Context |

`GEMINI_MODEL`, `NODE_ENV`, `PORT`, `DATABASE_URL`, `SUPABASE_URL` বা অন্য কোনো variable এই project-এর জন্য প্রয়োজন নেই। Model code-এ fixed আছে।

## GitHub update

ZIP extract করে `ai-courier-carrybee-starter` folder-এর ভেতরের সব file/folder repository root-এ upload করে পুরোনো file replace করবে। Parent folder-টি repository-র ভেতরে আরেকটি nested folder হিসেবে upload করবে না। Commit করে EdgeOne-এ নতুন deployment complete হতে দেবে।

## Test order

1. Gemini order parsing পরীক্ষা করো।
2. Pickup store list load করো।
3. Address resolve পরীক্ষা করো।
4. Booking-এর আগে নাম, ফোন, ঠিকানা, COD, weight, store ও delivery type নিজে যাচাই করো।
5. CarryBee-তে Production booking করলে বাস্তব shipment তৈরি হতে পারে। তাই merchant account ও store approval নিশ্চিত করে অনুমোদিত test/low-risk shipment দিয়ে পরীক্ষা করো।
6. Consignment ID দিয়ে tracking পরীক্ষা করো।

## API routes

- `POST /api/ai/parse-order`
- `GET /api/carrybee/stores`
- `POST /api/carrybee/resolve-address`
- `POST /api/carrybee/book-order`
- `GET /api/carrybee/tracking?id=...`

## গুরুত্বপূর্ণ সীমাবদ্ধতা ও নিরাপত্তা

- এই project-এ database বা স্থায়ী internal order history নেই। Browser refresh-এর পর app নিজে থেকে পুরোনো order history দেখাবে না। CarryBee-এর consignment ID সংরক্ষণ করে রাখবে; পরে tracking field-এ দিয়ে status দেখা যাবে।
- এই starter-এ admin login, rate limiting বা user-level access control নেই। তাই public website হিসেবে উন্মুক্ত করলে অন্য কেউ API endpoint ব্যবহার করে shipment booking চেষ্টা করতে পারে। Live use-এর আগে EdgeOne-এ access restriction/protection চালু করা জরুরি।
- Gemini-এর extracted তথ্য ভুল হতে পারে; যাচাই ছাড়া booking করবে না।
- Production credentials অবশ্যই CarryBee থেকে issue করা Production credentials হতে হবে। Sandbox credentials Production endpoint-এ কাজ করবে না।
- API secrets শুধু EdgeOne server-side Environment Variables-এ রাখবে।

EdgeOne Edge Functions documentation: https://pages.edgeone.ai/document/edge-functions
CarryBee API documentation: https://developers.carrybee.com/
