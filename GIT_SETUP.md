# Git Setup Instructions

Since Git is not currently available in your environment, follow these steps to initialize the repository:

## Step 1: Install Git

Download and install Git from: **https://git-scm.com/download/win**

Choose the default installation options.

## Step 2: Restart Your Terminal/VS Code

After installing Git, restart PowerShell or VS Code for the changes to take effect.

## Step 3: Initialize Git Repository

Run the following commands in PowerShell from the project root:

```bash
cd "c:\Users\akshi.kinger\OneDrive - Creative Capsule\Documents\waldorf-parent-support-app"
```

```bash
git init
```

```bash
git config user.name "Your Name"
git config user.email "your.email@gmail.com"
```

## Step 4: Create Initial Commit

```bash
git add .
git commit -m "Initial commit: Waldorf Parent Support App - AI PM Portfolio Project"
```

## Step 5: Add Remote Repository (For GitHub)

Once you create a repository on GitHub, add it as remote:

```bash
git remote add origin https://github.com/YOUR-USERNAME/waldorf-parent-support-app.git
git branch -M main
git push -u origin main
```

---

## Alternative: One-Command Setup

After installing Git, run this complete setup:

```bash
cd "c:\Users\akshi.kinger\OneDrive - Creative Capsule\Documents\waldorf-parent-support-app"; git init; git config user.name "Your Name"; git config user.email "your@email.com"; git add .; git commit -m "Initial commit: Waldorf Parent Support App - AI PM Portfolio"
```

## Verify Git Initialization

Check that Git was successfully initialized:

```bash
git status
```

You should see output like:
```
On branch master

Initial commit

Changes to be committed:
  (list of files)
```

---

**Next**: Once Git is initialized, you're ready to push to GitHub! 🚀
