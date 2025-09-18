# 🚀 Deploy to GitHub Pages - Quick Guide

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and log in
2. Click the **"+"** icon → **"New repository"**
3. **Repository name**: `sorting-visualizer`
4. **Description**: `Interactive Sorting Algorithm Visualizer with Mobile Support`
5. **Public** repository (required for free GitHub Pages)
6. **Don't** initialize with README/gitignore (we have files already)
7. Click **"Create repository"**

## Step 2: Deploy Your Code

After creating the repository, run the deployment script:

```powershell
.\deploy-to-github.ps1
```

**OR** run these commands manually:

```bash
# Add your GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/sorting-visualizer.git

# Push your code to GitHub
git push -u origin main
```

## Step 3: Enable GitHub Pages

1. Go to your repository: `https://github.com/YOUR_USERNAME/sorting-visualizer`
2. Click **"Settings"** tab
3. Scroll to **"Pages"** in left sidebar
4. Under **"Source"**: select **"Deploy from a branch"**
5. Select **"main"** branch and **"/ (root)"** folder
6. Click **"Save"**

## Step 4: Access Your Website

Your sorting visualizer will be live at:
```
https://YOUR_USERNAME.github.io/sorting-visualizer
```

⏳ **Note**: GitHub Pages deployment takes 2-10 minutes.

## 🎉 What You're Deploying

✅ **Interactive Sorting Visualizer**
✅ **5 Sorting Algorithms** (Bubble, Selection, Insertion, Merge, Quick)
✅ **Mobile-Friendly Design** with touch gestures
✅ **Real-time Statistics** and smooth animations  
✅ **Responsive Layout** for all devices
✅ **Touch Gestures** for mobile users
✅ **Modern UI** with glassmorphism effects

---

**Ready to share your sorting visualizer with the world! 🌟**
