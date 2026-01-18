# 📱 Android Quiz App

Un quiz interactiv pentru testarea cunoștințelor despre dezvoltarea aplicațiilor Android. Conține **135+ întrebări** care acoperă:

- Activity Lifecycle
- Fragments & FragmentTransactions
- Intents (explicit și implicit)
- SQLite & Room Database
- Firebase Realtime Database
- SharedPreferences
- UI Components (Views, Layouts, Adapters)
- Services & BroadcastReceivers
- AsyncTask & Threading
- Canvas Drawing
- JSON/XML Parsing
- Permissions
- Și multe altele!

## 🚀 Deploy pe Vercel

### Metoda 1: Deploy direct din GitHub (Recomandat)

1. **Creează un repository pe GitHub:**
   ```bash
   # În directorul proiectului
   git init
   git add .
   git commit -m "Initial commit - Android Quiz App"
   ```

2. **Creează un repository nou pe GitHub.com** și urmează instrucțiunile pentru a-l conecta:
   ```bash
   git remote add origin https://github.com/USERNAME/android-quiz-app.git
   git branch -M main
   git push -u origin main
   ```

3. **Conectează-te la Vercel:**
   - Mergi la [vercel.com](https://vercel.com)
   - Click pe "Add New..." → "Project"
   - Selectează repository-ul `android-quiz-app`
   - Click "Deploy"
   - Gata! 🎉

### Metoda 2: Deploy cu Vercel CLI

1. **Instalează Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login în Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   # În directorul proiectului
   vercel
   ```

4. **Pentru production:**
   ```bash
   vercel --prod
   ```

## 💻 Rulare locală

```bash
# Instalează dependențele
npm install

# Pornește serverul de dezvoltare
npm run dev

# Deschide http://localhost:3000
```

## 📁 Structura proiectului

```
android-quiz-app/
├── app/
│   ├── globals.css      # Stiluri globale + animații
│   ├── layout.js        # Layout principal + metadata
│   └── page.js          # Pagina principală
├── components/
│   └── Quiz.js          # Componenta quiz
├── lib/
│   └── questions.js     # Baza de date cu întrebări
├── public/              # Fișiere statice
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ✨ Funcționalități

- ✅ 135+ întrebări despre Android Development
- ✅ Întrebări randomizate la fiecare quiz
- ✅ Selectare număr de întrebări (10, 20, 30, 50, 100, toate)
- ✅ Feedback instant (corect/greșit)
- ✅ Bară de progres
- ✅ Sistem de notare (A-F)
- ✅ Vizualizare răspunsuri greșite la final
- ✅ Design modern, dark theme
- ✅ Responsive (funcționează pe mobil)
- ✅ Animații fluide

## 🛠 Tehnologii folosite

- **Next.js 14** - React framework
- **Tailwind CSS** - Styling
- **Vercel** - Hosting & Deployment

## 📝 Licență

MIT License - folosește liber pentru studiu!

---

Creat cu ❤️ pentru studenții la Android Development
