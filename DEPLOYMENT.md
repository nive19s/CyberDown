# Deployment Guide - Hosting Cyberdown

To get your site live on the internet and start earning from ads, follow these steps to deploy using **Railway.app** (the most compatible platform for our Docker setup).

## Step 1: Create a GitHub Repository
1. Go to [GitHub.com](https://github.com/) and create a new **Private** or **Public** repository named `cyberdown`.
2. Push your code to this repository:
   ```bash
   git init
   git add .
   git commit -m "Initial Launch"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

## Step 2: Connect to Railway
1. Go to [Railway.app](https://railway.app/) and sign up with your GitHub account.
2. Click **+ New Project** -> **Deploy from GitHub repo**.
3. Select your `cyberdown` repository.

## Step 3: Configure Environment
1. In Railway, go to the **Variables** tab of your service.
2. Add `PORT` with the value `3001` (though Railway usually detects this automatically).
3. If you have a Gemini API key or other secrets, add them here too.

## Step 4: Verify Deployment
1. Wait for the build to finish (it will use the `Dockerfile` I created).
2. Railway will give you a default URL like `cyberdown-production.up.railway.app`.
3. Open it and check if the site loads!

## Step 5: Add Your Custom Domain
1. In Railway, go to **Settings** -> **Domains**.
2. Click **Custom Domain** and enter your domain (e.g., `cyberdown.com`).
3. Follow the DNS instructions to point your domain to Railway.

---

### Once the site is live:
1. Go to **Adsterra** or your chosen ad network.
2. Add your new domain for approval.
3. Once approved, paste their ad code into `index.html` and push the change to GitHub. Railway will automatically redeploy with the ads!
