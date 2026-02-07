<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# NEIS School Meal Finder

A school meal inquiry web app built with React and Vite. Powered by NEIS Open API.

View your app in AI Studio: https://ai.studio/apps/drive/1jkWlrvb7h9klipvlq39wxPDjWznc2ll4

## Run Locally

**Prerequisites:**
- Node.js (v16 or higher)
- npm

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` file and set your NEIS API key:
   ```bash
   VITE_NEIS_API_KEY=your_neis_api_key_here
   ```
   - Get your API key from: https://open.neis.go.kr/portal/api/key/regist

3. Run the app:
   ```bash
   npm run dev
   ```
   - App will be available at `http://localhost:3000`

## Build

```bash
npm run build
```

The build output will be in the `dist` folder.

## Deploy to Netlify

### Option 1: Using Netlify CLI (Recommended)

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Deploy:
   ```bash
   netlify deploy --prod
   ```

### Option 2: Using Netlify UI (GitHub Connection)

1. Push your code to GitHub
2. Go to https://app.netlify.com and sign up/login
3. Click "Add new site" → "Import an existing project"
4. Select your GitHub repository
5. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Add environment variables:
   - Click "Site settings" → "Build & deploy" → "Environment"
   - Add `VITE_NEIS_API_KEY` with your API key
7. Deploy!

### Option 3: Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to Netlify via drag & drop on https://app.netlify.com
