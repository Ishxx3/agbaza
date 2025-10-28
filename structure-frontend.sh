
src/
│
├── components/           # Dossier global pour tous les composants
│   ├── atoms/            # Composants de base (éléments individuels et réutilisables)
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Icon.tsx
│   │   └── Text.tsx
│   │
│   ├── molecules/        # Combinaisons simples d'atoms
│   │   ├── FormField.tsx
│   │   ├── Card.tsx
│   │   ├── Header.tsx
│   │   └── ProfileInfo.tsx
│   │
│   ├── organisms/        # Regroupe plusieurs molecules (parties de pages)
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── UserProfile.tsx
│   │   └── Sidebar.tsx
│   │
│   ├── templates/        # Layouts complets (ex : mise en page des templates de page)
│   │   ├── MainLayout.tsx
│   │   ├── DashboardLayout.tsx
│   │   └── AuthLayout.tsx
│   │
│   └── pages/            # Pages individuelles de l'application
│       ├── HomePage.tsx
│       ├── DashboardPage.tsx
│       └── ProfilePage.tsx
│
├── hooks/                # Hooks personnalisés pour la logique
│   ├── useAuth.ts
│   └── useForm.ts
│
├── services/             # Services pour API, Firebase, etc.
│   ├── apiService.ts
│   └── userService.ts
│
├── types/                # Typages TypeScript centralisés
│   ├── User.ts
│   └── Form.ts
│
├── store/                # Gestion d'état globale (Redux, Zustand)
│   ├── userSlice.ts
│   └── store.ts
│
├── utils/                # Fonctions utilitaires
│   ├── formatDate.ts
│   └── validateEmail.ts
│
└── App.tsx               # Fichier principal React


npm install cross-env



// For Zustand for global state management with local storage persistence

npm install zod


npm install zustand persist


npm install @radix-ui/react-toast


npm install react-phone-number-input

npm uninstall react-phone-input-2

npm install styled-components

npm install --save-dev @types/styled-components