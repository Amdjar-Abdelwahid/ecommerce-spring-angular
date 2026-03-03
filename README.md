# Ecommerce Spring Angular - TP11

Application E-Commerce complète réalisée dans le cadre du module **JEE**.
Ce projet implémente une architecture complète séparant le Backend (Spring Boot) et le Frontend (Angular).

**Auteur :** Abdelwahid Amdjar (5IIR G4)

## 🚀 Fonctionnalités

- Gestion des Catégories (CRUD)
- Gestion des Produits (CRUD)
- Architecture RESTfull
- Interface utilisateur moderne et responsive

## 🛠 Technologies Utilizees

### Backend
- **Framework :** Spring Boot 3.x
- **Langage :** Java
- **Base de données :** H2 (In-memory)
- **Build Tool :** Maven

### Frontend
- **Framework :** Angular 17+
- **Langage :** TypeScript / HTML / CSS
- **Design :** CSS Moderne (Glassmorphism, Gradients)

## ⚙️ Installation et Démarrage

### 1. Backend (Spring Boot)
```bash
cd ecommerce-backend
mvn spring-boot:run
```
L'API sera accessible sur `http://localhost:8080`.

### 2. Frontend (Angular)
```bash
cd ecommerce-frontend
npm install
ng serve
```
L'application sera accessible sur `http://localhost:4200`.

## 📦 Structure du Projet
```
tp11/
├── ecommerce-backend/   # Code source API Spring Boot
├── ecommerce-frontend/  # Code source Client Angular
├── rapport_tp11.tex     # Rapport du TP en LaTeX
└── README.md            # Documentation du projet
```
