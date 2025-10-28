# 🎯 Principe : Définir une Fonction de Proportionnalité

On veut que la taille du bouton (**h** et **w**) s’adapte de manière fluide selon la largeur de l’écran (**screenWidth**).
Une bonne approche est d’utiliser une **fonction affine** ou **logarithmique** pour ajuster les dimensions en fonction de **screenWidth**.

## 📌 Idée principale :
- La **largeur (w)** et la **hauteur (h)** doivent être proportionnelles à la taille de l’écran.
- On peut définir une échelle dynamique à l’aide d’une **fonction affine** du type :

  \[ w = a \times screenWidth + b \]
  \[ h = c \times w \]

  où :
  - `a` et `b` sont des coefficients ajustables pour obtenir un bon rendu.
  - `c` est un ratio constant pour conserver la proportion hauteur/largeur du bouton.

---

## 📌 Détermination des Coefficients

### **Choix des tailles idéales pour 2 extrêmes (mobile et grand écran)**
- **Mobile (320px)** → Bouton de `w = 120px`, `h = 40px`
- **4K (2560px)** → Bouton de `w = 350px`, `h = 100px`

### **Résolution du système d’équations**
On pose :
- \( 120 = a \times 320 + b \)
- \( 350 = a \times 2560 + b \)

### **Calcul des Coefficients**

On résout :

\[ a = \frac{350 - 120}{2560 - 320} = \frac{230}{2240} \approx 0.1027 \]

\[ b = 120 - (0.1027 \times 320) \approx 86.1 \]

Donc :

\[ w = 0.1027 \times screenWidth + 86.1 \]

Ensuite, pour conserver le ratio de proportionnalité, on choisit **c = 0.33** (ratio basé sur un bon rendu visuel) :

\[ h = 0.33 \times w \]

---

## 🚀 **Implémentation en React + TypeScript**

```tsx
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

const Button: React.FC<ButtonProps> = ({ children, variant = "primary", className, ...props }) => {
  // Calcul dynamique de la taille selon la largeur de l'écran
  const screenWidth = window.innerWidth; // Largeur du viewport
  const width = 0.1027 * screenWidth + 86.1;
  const height = 0.33 * width;

  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-600 text-white hover:bg-gray-700",
  };

  return (
    <button
      style={{ width: `${width}px`, height: `${height}px` }}
      className={`rounded-lg font-medium transition-all duration-300 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
```

---

## 🎯 **Pourquoi cette solution fonctionne bien ?**
✅ **Taille totalement indépendante** du parent.  
✅ **Bouton toujours harmonieux**, quelle que soit la taille de l’écran.  
✅ **Utilisation d’une formule mathématique** pour garantir la proportionnalité.  
✅ **Possibilité de modifier les coefficients** si nécessaire pour ajuster le rendu.  

---

## 🔥 **Améliorations possibles**
1. **Rendre le calcul réactif** avec `useState` et `useEffect` pour mettre à jour la taille au redimensionnement.
2. **Ajouter des limites min/max** pour éviter un bouton trop petit ou trop grand :  
   ```tsx
   const width = Math.max(120, Math.min(350, 0.1027 * screenWidth + 86.1));
   ```
3. **Tester d’autres ratios (`c`)** pour des variantes de proportions.

---

### **Conclusion**
Cette approche mathématique garantit un **bouton esthétiquement proportionnel** sur tous les écrans, sans dépendre d’un parent ! 🚀
