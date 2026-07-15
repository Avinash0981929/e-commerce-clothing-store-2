# Elegant Threads

Static, responsive women’s fashion catalog. Open `index.html` in a browser or host the three website files on any static host.

## Form to Google Sheets + email

1. Make a Google Sheet and add these headings: Date, Customer Name, Phone, WhatsApp, Email, Address, City, State, PIN, Ordered Products, Notes, Preferred Contact Time.
2. In that Sheet, open **Extensions → Apps Script**, paste [`google-apps-script.gs`](google-apps-script.gs), and replace `owner@example.com`.
3. Deploy it as a **Web app** with access set to **Anyone**. Copy the web-app URL.
4. In [`app.js`](app.js), replace the empty `GOOGLE_SCRIPT_URL` value with that URL.

Until configured, the form opens a prefilled email to `hello@elegantthreads.in`, so enquiries never disappear.
