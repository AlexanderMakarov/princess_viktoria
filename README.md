# Princess Viktoria

HTML game built with React.

**Play online:** [https://alexandermakarov.github.io/princess_viktoria/](https://alexandermakarov.github.io/princess_viktoria/)

> **Note:** This app was initially generated in Google AI Studio.

## Run Locally

**Prerequisites:**  Node.js or Bun

### Using Bun (Recommended)

1. Install dependencies:
   ```bash
   bun install
   ```
2. Run the development server:
   ```bash
   bun run dev
   ```
   or simply:
   ```bash
   bun dev
   ```
3. Open your browser and navigate to `http://localhost:3000`

### Using npm

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to `http://localhost:3000`

## Deploy

### Deploy to GitHub Pages (Free)

**Automatic Deployment via GitHub Actions:**

1. Push your code to a GitHub repository
2. Go to your repository → **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions** (if not already selected)
4. The workflow will automatically enable and deploy Pages on every push to `main` or `master` branch
5. Your app will be available at: [https://alexandermakarov.github.io/princess_viktoria/](https://alexandermakarov.github.io/princess_viktoria/)

**Note:** The workflow will automatically enable GitHub Pages if it's not already enabled. Make sure your repository has the necessary permissions (Settings → Actions → General → Workflow permissions → Read and write permissions).

**Manual Deployment:**

If you prefer to deploy manually:

```bash
# Build and deploy in one command
bun run deploy

# Or step by step:
bun run build
bunx gh-pages -d dist
```

**Note:** If your repository name is different, update the `BASE_URL` in `.github/workflows/deploy.yml` to match your repository name.

### Deploy to Vercel (Alternative - Free)

Vercel automatically detects Vite projects and configures them correctly.

**Option 1: Deploy via Vercel CLI**

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   # or with Bun
   bun add -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts to complete deployment.

**Option 2: Deploy via GitHub**

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "Add New Project"
4. Import your repository
5. Vercel will auto-detect Vite - click "Deploy"
6. Your app will be live in seconds!

### Deploy to Netlify (Alternative - Free)

1. Push your code to a GitHub repository
2. Go to [netlify.com](https://netlify.com) and sign in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Configure build settings:
   - **Build command:** `npm run build` (or `bun run build`)
   - **Publish directory:** `dist`
6. Click "Deploy site"

### Build for Production

To build the app locally:

```bash
# With Bun
bun run build

# With npm
npm run build
```

The production build will be in the `dist` directory. You can preview it locally with:

```bash
# With Bun
bun run preview

# With npm
npm run preview
```
