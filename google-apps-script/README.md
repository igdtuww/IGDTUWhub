# IGDTUWHub Notes & PYQ Upload Setup (Google Apps Script)

Follow these 4 quick steps (~2 minutes) to connect the `#about` PDF upload form directly to your Google Drive & Email for free:

1. Sign into Google with your **IGDTUWHub** account and open [https://script.google.com](https://script.google.com).
2. Click **New project**, replace the default editor code with the contents of [`Code.gs`](./Code.gs), and save (`Ctrl + S`).
3. Click **Deploy → New deployment**:
   - Select type: **Web app**
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
   - Click **Deploy**, grant Google Drive + Mail permissions, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
4. Open [`../script.js`](../script.js), search for `NOTES_UPLOAD_SCRIPT_URL`, and paste your Web App URL between the quotes:
   ```js
   const NOTES_UPLOAD_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_ID/exec";
   ```

Once pasted and pushed, every uploaded PDF is saved automatically into a **`IGDTUWHub Submitted Notes`** folder in your Google Drive and emailed to your account (with the Drive link + attached file when under 18 MB).
