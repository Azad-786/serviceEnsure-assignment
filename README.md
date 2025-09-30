# 🌐 CloudPro Hosting Solutions - Landing Page  

A fully responsive, modern landing page built as part of a **Web Designer + Developer Practical Assignment**.  
The project demonstrates **UI/UX design sensibility**, **front-end development with Next.js**, and **backend integration with Node.js, Express.js, and MongoDB** for form handling and data storage.  

🔗 **Live Website:** [Frontend Link](https://vercal-hoisting.vercel.app/)  
🔗 **GitHub Repository:** [Repo Link](https://github.com/Azad-786/serviceEnsure-assignment)  

---

## 📌 Project Overview  

The goal of this project was to design and develop a **one-page landing site** for a fictional client — **CloudPro Hosting Solutions**.  
The website highlights their **cloud hosting services, key offerings, and pricing plans** while featuring a **contact form** integrated with a backend to handle user submissions.  

The project focuses on:  
- Responsive UI/UX  
- Clean component-based architecture  
- SEO optimization  
- Full-stack integration (Frontend + Backend)  
- Deployment on **Vercel**  

---

## 🎨 Frontend (Next.js)

The frontend was implemented using **Next.js** because of its:  
- **SEO advantages** → Built-in server-side rendering and meta tag management  
- **Fast performance** → Automatic code splitting and optimized builds  
- **Developer productivity** → Component-based structure with React  
- **Scalability** → Easily extendable for future CMS or API integrations  

### ✨ Features Implemented:
- **Component-based structure**  
  - `Header`, `Hero`, `Services`, `Features`, `Pricing`, `Footer`  
- **SEO Optimization**  
  - Meta title & description added in `layout.js`  
- **Styling**  
  - Dedicated `styles` folder with separate CSS files  
  - Consistent color palette, hover effects, and transitions  
- **Responsiveness**  
  - Fully responsive across desktop, tablet, and mobile  
- **Smooth Navigation**  
  - Smooth scrolling added for better user experience  

---

## ⚙️ Backend (Node.js + Express.js + MongoDB)

The backend was developed with **Node.js and Express.js**, while **MongoDB** was used for efficient data storage.  

### 🔑 Why Node.js & Express.js?
- **Non-blocking, event-driven** → Handles concurrent requests efficiently  
- **Lightweight & Fast** → Perfect for APIs and form submissions  
- **Rich ecosystem** → Large community and packages for scalability  

### 🔑 Why MongoDB?
- **Flexible schema** → Easy to adjust as requirements grow  
- **Scalable** → Can handle large amounts of data in the future  
- **JSON-like documents** → Naturally integrates with Node.js  

### 📂 Backend Structure:
- **Config** → Database connection setup  
- **Controller** → Logic for handling POST requests (form submissions)  
- **Model** → Schema definition for user form entries  
- **Routes** → API routes for form submission (`/api/v1/services`)  

### 🔗 API Flow:
1. User submits the **Contact Form**  
2. Data is sent to the backend API (`/api/v1/services`)  
3. Express controller validates and saves the data in **MongoDB**  
4. Entries are securely stored and retrievable for admin usage  

---

## 🚀 Deployment  

- **Frontend**: Deployed on **Vercel** (fast, serverless, CDN-backed hosting)  
- **Backend**: Deployed on **Vercel** as serverless functions for API handling  

This setup ensures **scalability, global edge performance, and seamless integration** between frontend and backend.  

---

## ⚡ Challenges Faced  

- Ensuring **SEO optimization** within Next.js layouts (meta tags, descriptions, titles)  
- Making the layout **fully responsive** across desktop, tablet, and mobile devices  
- Connecting **frontend form submission** with backend API + MongoDB for data storage  
- Deploying both **frontend and backend smoothly on Vercel** without build or environment issues  

---

## 📂 Project Structure  

📦 cloudpro-landing
├── frontend (Next.js)
│ ├── components
│ │ ├── Header.js
│ │ ├── Hero.js
│ │ ├── Services.js
│ │ ├── Features.js
│ │ ├── Pricing.js
│ │ └── Footer.js
│ ├── styles
│ ├── config
│ └── layout.js
│
├── backend (Node.js + Express)
│ ├── config
│ ├── controllers
│ ├── models
│ └── routes

---


## 🖥️ How to Run the Project Locally  

To run the project locally on your system, follow these steps:  

1. Open **VS Code** and launch a terminal.  

### Frontend (Next.js)  
```bash
cd frontend
npm install
npm run dev

### Backend (Node.js)  
```bash
cd backend
npm install
npm start

