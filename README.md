# Notes App 📝

A simple web-based note-taking application built with Vanilla JavaScript, Web Components, and RESTful API. This project implements a modular architecture using Webpack as the bundler.
### 📸 Application Screenshots
### 🏠 Dashboard - Main Interface

## 📸 Application Screenshots

### 🏠 **Dashboard - Main Interface**
![Dashboard](./screenshot/dasboard.png)  
*Clean and modern interface showing the note input form and active notes section with gradient header.*

### 📝 **Active Notes Section**
![Menu](./screenshot/menu.png)  
*Display of active notes with "Archive" and "Delete" buttons. Each note card has hover effects and clean typography.*

### 📦 **Archived Notes Section**
![Menu Archive](./screenshot/menu-arsip.png)  
*Archived notes section with visual differentiation (dashed border, muted colors) and "Unarchive" button.*

### ✅ **Success Notification**
![Success Alert](./screenshot/swal-success.png)  
*SweetAlert2 success modal confirming when a note is successfully added or archived.*

### ⚠️ **Delete Confirmation**
![Delete Alert](./screenshot/swal-delete.png)  
*Warning modal with confirmation before deleting a note permanently.*

📁 Project Structure
--
```
notes-app/

├── src/

│   ├── index.html                  # Entry point HTML

│   ├── scripts/

│   │   ├── index.js               # Main JavaScript entry point

│   │   ├── api/

│   │   │   └── notesApi.js        # API service layer

│   │   └── components/            # Web Components

│   │       ├── app-header.js

│   │       ├── loading-indicator.js

│   │       ├── note-input.js

│   │       ├── note-item.js

│   │       └── notes-list.js

│   └── styles/

│       └── styles.css            # Global styles

├── webpack.common.js             # Webpack common 
configuration

├── webpack.dev.js                # Webpack development 
configuration

├── webpack.prod.js               # Webpack production configuration

├── package.json                  # Dependencies & scripts

├── package-lock.json

├── .prettierrc                   # Code formatter 
configuration

└── .gitignore
```

🛠️ Technologies Used

    Vanilla JavaScript (ES6+)

    Web Components – Custom Elements, Shadow DOM

    Webpack – Module bundler with development/production configurations

    CSS3 – Animations, Flexbox, Grid, Responsive Design

    Fetch API – For RESTful communication

    SweetAlert2 – Interactive modals and notifications

🔧 API Endpoints

The application uses Dicoding Notes API v2:
Method	Endpoint	Description
GET	/notes	Fetch active notes
GET	/notes/archived	Fetch archived notes
POST	/notes	Add a new note
DELETE	/notes/{id}	Delete a note
POST	/notes/{id}/archive	Archive a note
POST	/notes/{id}/unarchive	Unarchive a note
🧩 Web Components
1. <app-header>

    Displays application title and description

    Gradient background with modern styling

2. <note-input>

    Form for adding new notes

    Input validation (title and content cannot be empty)

    Integration with addNote API

3. <note-item>

    Displays a single note (title, date, content)

    Action buttons: Archive/Delete

    XSS protection with escapeHtml()

4. <notes-list>

    Container for displaying multiple <note-item> components

    Handles empty state

5. <loading-indicator>

    Loading indicator with spin animation

    show() and hide() methods

🚀 How to Run
--
Development Mode
bash

npm run start-dev

The application will run at http://localhost:8080 with hot reload.
Production Build
bash

npm run build

Build files will be generated in the dist/ folder.
📦 NPM Scripts
json

"scripts": {
  "start-dev": "webpack serve --config webpack.dev.js",
  "build": "webpack --config webpack.prod.js"
}

🎨 UI/UX Features
--

    Responsive Design – Layout adapts to screen size

    Animations – Fade in, pulse, spin for visual feedback

    Card Hover Effect – Elevation and scaling on hover

    Archived Notes Styling – Distinct visual treatment for archived notes

    Loading States – Animated loading indicator

    Error Handling – Error modals with SweetAlert2

🔐 Security Features
--

    XSS Protection – HTML escaping for dynamic content rendering

    Input Validation – Client-side validation before submission

    Error Boundaries – Try-catch for async operations

🧪 Testing
--
To test the application:

    Ensure internet connection is active (uses external API)

    Add a note with title and content

    Try archiving and deleting notes

    Check console for API response logs

📝 Development Notes

    Modularity: Each component is separate and reusable

    Separation of Concerns: API logic separated in service layer

    Performance: Bundle optimized with Webpack

    Maintainability: Code formatted with Prettier

🔮 Future Enhancements

    Add note editing feature

    Implement search/filter functionality

    Dark mode toggle

    Unit testing with Jest

    PWA support (service worker, manifest)

📄 License

This project is created for learning purposes. API courtesy of Dicoding.
