# 🏥 Projet : Système Multi-Agents Médical Intelligent avec LangGraph & OpenAI

---

# 📌 Présentation du Projet

Ce projet implémente une architecture **Multi-Agents IA** appliquée au domaine médical en utilisant :

* **LangGraph**
* **OpenAI GPT**
* **FastAPI**
* **React.js**
* **TailwindCSS**

Le système simule une consultation clinique conversationnelle dans laquelle plusieurs agents spécialisés collaborent afin de :

* collecter les informations du patient,
* poser des questions médicales dynamiques,
* effectuer une orientation diagnostique,
* permettre une validation médicale,
* générer automatiquement un rapport clinique final.

Le projet combine :

* orchestration Multi-Agents,
* workflow conversationnel intelligent,
* interface utilisateur moderne,
* intégration d’un véritable modèle LLM OpenAI.

---

# 🎯 Objectifs du Projet

Le système a pour objectif de :

* automatiser le tri clinique initial,
* démontrer une architecture Multi-Agents,
* orchestrer plusieurs agents IA avec LangGraph,
* intégrer un modèle LLM OpenAI,
* créer un workflow médical conversationnel intelligent,
* générer automatiquement des synthèses cliniques.

---

# 🧠 Architecture Générale

```text
Frontend React
       ↓
API FastAPI
       ↓
Workflow LangGraph
       ↓
Agents IA spécialisés
       ↓
LLM OpenAI GPT
```

---

# 🛠️ Technologies Utilisées

# 🔹 Frontend

* React.js
* Vite
* TailwindCSS
* Axios
* Framer Motion
* Lucide React

---

# 🔹 Backend

* Python 3.13
* FastAPI
* Uvicorn
* LangGraph
* LangChain OpenAI
* OpenAI API
* Pydantic
* Python Dotenv

---

# 🤖 Fonctionnalités Principales

# ✅ Fonctionnalités Implémentées

* Supervisor LangGraph
* Diagnostic Agent intelligent
* Questions médicales dynamiques générées par GPT
* Human-in-the-Loop médecin
* Recommandation clinique prudente
* Report Agent
* API REST FastAPI
* Sessions conversationnelles
* Rapport clinique final
* Workflow Multi-Agents
* Interface moderne responsive
* Timeline des agents
* Communication Frontend / Backend via Axios
* Dark Mode
* Couleurs pastel personnalisées
* Compatible LangGraph Studio
* Préparation MCP Server

---

# 📂 Structure du Projet

```text
medical_multi_agent_project/
│
├── backend/
│   ├── app/
│   │   ├── api.py
│   │   ├── graph.py
│   │   ├── state.py
│   │   ├── llm.py
│   │   │
│   │   ├── nodes/
│   │   │   ├── supervisor.py
│   │   │   ├── diagnostic_agent.py
│   │   │   ├── physician_review.py
│   │   │   └── report_agent.py
│   │   │
│   │   └── tools/
│   │       ├── patient_tools.py
│   │       └── care_tools.py
│   │
│   ├── requirements.txt
│   └── test_graph.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── images/
├── mcp_server/
├── README.md
├── implementation_plan.md
└── .env
```

---

# 🔄 Workflow LangGraph

Le workflow suit le pipeline suivant :

```text
Supervisor
    ↓
Diagnostic Agent
    ↓
Physician Review
    ↓
Report Agent
    ↓
END
```

---

# 🧩 Description des Agents

# 🔹 Supervisor Agent

Responsable de :

* l’orchestration globale,
* la gestion des transitions,
* le routage entre les agents.

---

# 🔹 Diagnostic Agent

Responsable de :

* poser les questions médicales,
* collecter les réponses patient,
* utiliser GPT pour générer des questions pertinentes,
* produire une synthèse clinique préliminaire.

Exemples de questions :

* antécédents médicaux,
* allergies,
* durée des symptômes,
* traitements en cours,
* intensité des douleurs,
* contexte infectieux.

---

# 🔹 Physician Review Agent

Responsable de :

* la validation médicale,
* l’ajout des traitements,
* la supervision clinique.

---

# 🔹 Report Agent

Responsable de :

* générer le rapport final,
* produire les recommandations,
* structurer les résultats médicaux.

---

# 🤖 Intégration OpenAI GPT

Le système utilise OpenAI GPT via LangChain afin de :

* générer dynamiquement les questions médicales,
* améliorer la pertinence conversationnelle,
* créer des interactions plus naturelles.

---

# ⚙️ Installation Backend

# 📌 Accéder au backend

```bash
cd backend
```

---

# 📌 Créer un environnement virtuel

```bash
python -m venv venv
```

---

# 📌 Activer l’environnement

### Windows PowerShell

```bash
.\venv\Scripts\Activate.ps1
```

---

# 📌 Installer les dépendances

```bash
pip install -r requirements.txt
```

---

# 📌 Installer OpenAI

```bash
pip install langchain-openai openai python-dotenv
```

---

# 🔐 Configuration OpenAI

Créer un fichier `.env` :

```env
OPENAI_API_KEY=VOTRE_CLE_API
```

---

# 🧪 Test LangGraph

```bash
python test_graph.py
```

---

# 🚀 Lancer le Backend

```bash
uvicorn app.api:app --reload
```

---

# 🌐 Backend Disponible

```text
http://127.0.0.1:8000
```

---

# 📚 Swagger Documentation

```text
http://127.0.0.1:8000/docs
```

---

# 💻 Installation Frontend

# 📌 Accéder au frontend

```bash
cd frontend
```

---

# 📌 Installer les dépendances

```bash
npm install
```

---

# 📌 Lancer le frontend

```bash
npm run dev
```

---

# 🌐 Frontend Disponible

```text
http://localhost:5173
```

---

# 🔌 Endpoints API

# 📌 Démarrer une session

```http
POST /sessions/start
```

---

# 📌 Démarrer une consultation

```http
POST /consultation/start
```

### Exemple

```json
{
  "patient_case": "Patient avec fièvre, fatigue et toux depuis trois jours."
}
```

---

# 📌 Continuer la consultation

```http
POST /consultation/resume
```

### Réponse patient

```json
{
  "thread_id": "ID_RETOURNE",
  "patient_answer": "Depuis trois jours."
}
```

---

### Validation médecin

```json
{
  "thread_id": "ID_RETOURNE",
  "physician_treatment": "Repos, hydratation, surveillance clinique."
}
```

---

# 📌 Obtenir la consultation

```http
GET /consultation/{thread_id}
```

---

# 📌 Obtenir le rapport final

```http
GET /consultation/{thread_id}/report
```

---

# 🎨 Interface Utilisateur

L’interface comprend :

* Dashboard moderne,
* Timeline Multi-Agents,
* Chat conversationnel,
* Dark Mode,
* Couleurs pastel modernes,
* Sessions dynamiques,
* Rapport clinique final,
* Interface responsive.

---

# 🌙 Dark Mode

Le système inclut :

* thème clair/sombre,
* couleurs pastel modernes,
* interface médicale minimaliste,
* personnalisation visuelle.

---

# 🔒 Sécurité et Validation

Le système utilise :

* validation Pydantic,
* isolation des sessions,
* gestion des états LangGraph,
* gestion des thread_id.

---

# ⚠️ Limites Actuelles

* Pas de base de données persistante,
* pas d’authentification,
* historique non sauvegardé,
* pas d’export PDF,
* modèle non spécialisé médicalement.

---

# 🚀 Améliorations Futures

* Intégration GPT-4,
* export PDF,
* authentification JWT,
* base PostgreSQL,
* historique complet,
* dashboard analytique,
* système de priorisation clinique,
* intégration dossiers patients,
* monitoring médical avancé.

---

# ✅ Résultats Obtenus

Le projet permet :

✅ une architecture Multi-Agents fonctionnelle
✅ un workflow LangGraph opérationnel
✅ une consultation conversationnelle intelligente
✅ l’intégration d’un LLM OpenAI
✅ une génération automatique de rapport clinique
✅ une interface moderne React/Tailwind

---

# 👩‍💻 Auteur

Projet réalisé par :

## Dr. HAZIME Sofia

Dans le cadre d’un projet académique sur :

### Architecture Multi-Agents IA avec LangGraph & OpenAI

---

# ⚖️ Mention Éthique

Ce système :

* ne remplace pas un médecin,
* ne fournit pas de diagnostic médical définitif,
* constitue un prototype académique d’assistance clinique.

---

# 📌 Conclusion

Ce projet démontre l’intégration de :

* LangGraph,
* architectures Multi-Agents,
* OpenAI GPT,
* FastAPI,
* React.js,
* workflows conversationnels IA,

dans un environnement médical moderne et interactif.

Il constitue une base solide pour le développement futur de systèmes intelligents d’assistance clinique.
