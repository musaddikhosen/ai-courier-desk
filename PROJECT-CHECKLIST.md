# Deployment checklist

- [ ] Extract ZIP; upload its contents (not the enclosing folder) to repository root
- [ ] Root `index.html` and `assets/` are present
- [ ] `edge-functions/api/` is present (EdgeOne Makers routing)
- [ ] `shared/carrybee.js` is present
- [ ] EdgeOne `GEMINI_API_KEY` Secret is set
- [ ] CarryBee Production three credentials are set
- [ ] `CARRYBEE_BASE_URL=https://developers.carrybee.com`
- [ ] Wait for deployment after changing repository or environment variables
- [ ] Test AI parsing with dummy data
- [ ] Test CarryBee booking in Production only after verifying account and store approval

Gemini model is fixed in code to `gemini-3.5-flash-lite`.
This is a Production-endpoint integration build, but it is not security-hardened for unrestricted public access: no login, database, or rate limiting is included.
