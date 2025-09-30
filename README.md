# Event Management System

## Overview
A responsive event management system with Angular frontend and JSON server backend. Features include authentication, role-based routing, event CRUD, user profiles, applications, and more.

## Structure
- `src/` - Angular frontend (root)
- `backend/` - JSON server backend

## Setup Instructions

### Backend (JSON Server)
1. Open terminal in `backend` folder.
2. Run: `npm start`
   - This starts the JSON server at `http://localhost:3000`.
   - Data is stored in `db.json`.

### Frontend (Angular)
1. Open terminal in `src` folder.
2. Run: `npm start` or `ng serve`
   - This starts the Angular app at `http://localhost:4200`.

## Features
- Login/Register with validation
- Role-based routing (admin/organizer vs user)
- Event listing, details, CRUD (organizer)
- Event application, "My Applications" (user)
- View applicants (organizer)
- Responsive UI with Angular Material
- Navigation bar with role-specific menus
- Loading/error states, basic animations

## Extra Credit
- Uses [jsonplaceholder](https://github.com/SteveAdam/jsonplaceholder) for backend

---

Continue to implement the frontend and backend code as described in the requirements.