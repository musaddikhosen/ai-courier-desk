# GitHub-এ আপডেট করার সহজ নিয়ম

1. ZIP extract করো।
2. `ai-courier-carrybee-starter` folder-এর ভেতরে ঢোকো।
3. ভেতরের সব file/folder select করো — parent folder নয়।
4. GitHub → `ai-courier-desk` repository → Add file → Upload files।
5. সব selected file/folder drag করে upload area-তে ছাড়ো।
6. Commit message: `Update CarryBee Production integration; keep Gemini model unchanged`
7. Commit changes চাপো।
8. EdgeOne Makers deployment complete হওয়া পর্যন্ত অপেক্ষা করো।

**খেয়াল রাখবে:** GitHub-এ API key, Client Secret বা Client Context upload করবে না। এগুলো EdgeOne Environment Variables-এ থাকবে। এই build CarryBee Production endpoint ব্যবহার করে। Live booking-এর আগে Production credentials, store approval এবং EdgeOne access restriction যাচাই করবে।
