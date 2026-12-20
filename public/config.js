/* Where the frontend sends data.
   - Hosted on Vercel with the backend on Render: set apiBase to the Render URL,
     e.g. "https://baliraja-supplier-form.onrender.com" (no trailing slash).
   - Served by the Node server itself (same origin): leave apiBase as "".
   - No-backend Google Sheets version: paste the Apps Script /exec URL into appsScriptUrl. */
window.APP_CONFIG = {
  apiBase: "https://baliraja-procurement.onrender.com",
  appsScriptUrl: ""
};
