Here’s a clean, detailed **AI prompt** you can use (for tools like ChatGPT, Copilot, or code generators) to generate a full-stack Quiz Management System 👇

---

### :::writing{variant="standard" id="48291"}

**Prompt:**

Build a full-stack Quiz Management System project with both frontend and backend.

### Tech Stack:

* Frontend: React.js (with modern UI/UX, responsive design)
* Backend: Node.js with Express.js - JS
* Database: MongoDB (Mongoose)
* Authentication: JWT-based authentication

---

### Core Features:

#### 1. User (Student) Module:

* Students can **sign up and log in**
* Secure authentication with JWT
* Students can:

  * View available quiz categories
  * Select a category of interest
  * Attempt quizzes/tests
  * See their scores/results after submission
  * View their past test history

---

#### 2. Admin Module:

* Separate **admin login**
* Admin dashboard with protected routes
* Admin can:

  * Create, update, and delete quiz categories
  * Add, edit, and delete questions

    * Questions should support:

      * Multiple-choice answers (MCQs)
      * Correct answer tagging
  * View all registered students
  * Manage students (delete/block if needed)
  * View all tests attempted by students
  * Analyze performance (scores, attempts, etc.)

---

#### 3. Quiz/Test System:

* Each quiz belongs to a category
* Questions are dynamically fetched from backend
* Timer-based quiz (optional but preferred)
* Auto-submit on completion
* Score calculation logic on backend

---

### Database Schema (Suggested):

* **User Schema**

  * name
  * email
  * password (hashed)
  * role (student/admin)
  * createdAt

* **Category Schema**

  * title
  * description

* **Question Schema**

  * categoryId
  * questionText
  * options (array)
  * correctAnswer

* **Quiz Attempt Schema**

  * userId
  * categoryId
  * score
  * answers
  * attemptedAt

---

### API Requirements:

* Auth APIs (login/signup)
* Admin APIs:

  * Manage categories
  * Manage questions
  * View users
  * View attempts
* Student APIs:

  * Fetch categories
  * Fetch quiz questions
  * Submit quiz
  * Get results/history

---

### Frontend Pages:

 there will be two layout one for admin and one for students - 

 for styling  use tailwind css- dont use custom css..

#### Student:

* Login / Signup Page
* Dashboard (Categories list)
* Quiz Page
* Result Page
* History Page

#### Admin:

* Admin Login Page
* Admin Dashboard
* Manage Categories Page
* Manage Questions Page
* Manage Students Page
* View Reports/Attempts Page

---

### Additional Requirements:

* Use proper folder structure (MVC for backend)
* Use React Router for navigation
* Use Axios for API calls
* Add form validation
* Handle errors gracefully
* Use environment variables for sensitive data
* Add basic styling (Tailwind CSS or Bootstrap)

---

### Bonus Features (Optional but preferred):

* Timer for quiz
* Leaderboard
* Pagination for admin tables
* Search and filter functionality
* Dark mode UI

---

### Output Requirements:

* Provide complete backend code (Express server, routes, controllers, models)
* Provide complete frontend code (React components, pages, routing)
* Include instructions to run both frontend and backend
