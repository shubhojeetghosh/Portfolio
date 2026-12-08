# Developer Portfolio — Backend & Aspiring AI/ML Engineer

An animated, responsive portfolio website built with pure **HTML, CSS, and JavaScript** (zero build tools required — works directly on **GitHub Pages**).

## Folder Structure

```text
developer-portfolio/
├── index.html          # Main portfolio page
├── css/
│   └── style.css       # Dark theme, glassmorphism, animations & responsive styles
├── js/
│   ├── config.js       # <-- Edit your name, GitHub, LinkedIn, Gmail, and projects here
│   └── main.js         # Neural canvas animation, typing effect, filters & scroll reveal
├── assets/
│   └── profile.jpg     # Your profile picture
├── .gitignore
└── README.md
```

## How to Add Your Links & Personal Info

Open `js/config.js` and replace the placeholders in `window.PORTFOLIO_CONFIG`:

- `name`: Your full name
- `handle`: Your navbar handle
- `links.github`: Your GitHub profile URL
- `links.linkedin`: Your LinkedIn profile URL
- `links.gmail`: Your Gmail address
- `projects`: Update with your real GitHub repositories

All buttons, cards, and footer links update automatically.

## How to Push to GitHub & Host on GitHub Pages

1. Create a new repository on GitHub (for example, `portfolio` or `<your-username>.github.io`).
2. Open a terminal inside this folder and run:

```bash
git init
git add .
git commit -m "Initial commit: animated developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. To deploy for free on **GitHub Pages**:
   - Go to your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment**, select **Deploy from a branch**.
   - Choose `main` and `/ (root)`, then click **Save**.
