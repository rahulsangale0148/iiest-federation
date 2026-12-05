# iiest-federation – To-Do List App
Angular (frontend) + Node.js/Express (backend) + MongoDB.

## Backend
    cd backend
    cp .env.example .env
    npm install
    npm start        # http://localhost:3000
    npm test

## Frontend
    ng new frontend --routing=false --style=css
    # copy frontend-src/app/* into frontend/src/app/ (overwrite)
    # copy frontend-src/styles.css into frontend/src/styles.css
    cd frontend
    ng serve         # http://localhost:4200
    ng test
