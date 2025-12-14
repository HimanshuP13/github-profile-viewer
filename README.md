# 🚀 GitHub Profile Viewer

A simple and responsive **GitHub Profile Viewer** built with **React + Vite + Tailwind CSS**.  
It allows users to search any GitHub username and view profile details along with public repositories using pagination.

---

## ✨ Features

- 🔍 Search GitHub users by username  
- 👤 View user profile details:
  - Avatar
  - Name & Bio
  - Followers & Following
  - Join date
  - Portfolio / Website link
- 📦 View public repositories
- 📄 Pagination for repositories (6 repos per page)
- 🔗 Open GitHub profile & repo links in new tab
- 💾 LocalStorage support (persists data on refresh)
- 📱 Fully responsive UI

---

## 🛠 Tech Stack

- **React (Vite)**
- **Tailwind CSS**
- **GitHub REST API**
- **LocalStorage**
- **React-toastify**

---

## 📸 Screenshots
![Profile](src/assets/Profile.png)
![Repo](src/assets/Repo.png)

> 
> Example:
> - Profile View  
> - Repositories View with Pagination

---

## ⚙️ Environment Setup

Create a `.env` file in the **root directory** and add:

```env
VITE_GITHUB_API=https://api.github.com

git clone https://github.com/HimanshuP13/github-profile-viewer.git
cd GithubViewer
npm install
npm run dev


