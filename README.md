# INTERNCRED - Simple Internship Board

This is a beginner-friendly full-stack internship site (INTERNCRED) built with:
- Node.js + Express (backend)
- MongoDB Atlas (database)
- EJS templates (frontend) + CSS

Features:
- User registration/login (Recruiter or Student)
- Recruiters can post internships and view applicants
- Students can browse internships and apply (cover letter + resume link)
- Simple, aesthetic UI

---

## Quick start (VS Code)

1. **Install prerequisites**
   - Install Node.js (v16 or later) and npm from https://nodejs.org/
   - Create a free MongoDB Atlas account: https://www.mongodb.com/cloud/atlas

2. **Unzip & open**
   - Unzip `INTERNCRED.zip` and open the folder in VS Code.

3. **Install dependencies**
   - Open a terminal in the project folder and run:
     ```
     npm install
     ```

4. **Create environment file**
   - Copy `.env.example` to `.env` and fill in:
     ```
     MONGO_URI=your_mongodb_atlas_connection_string_here
     SESSION_SECRET=a_strong_secret
     PORT=3000
     ```
   - Example MongoDB connection string (replace with your details):
     ```
     mongodb+srv://<username>:<password>@cluster0.yourcluster.mongodb.net/interncred?retryWrites=true&w=majority
     ```
   - To get a connection string: in Atlas choose "Connect" -> "Connect your application" and copy the URI. Make sure to create a database user and allow your IP (or 0.0.0.0/0 for testing).

5. **Run**
   - For development with auto-reload (requires `nodemon`):
     ```
     npm run dev
     ```
   - Or run normally:
     ```
     npm start
     ```
   - Open http://localhost:3000

6. **Usage**
   - Register as a **Recruiter** to post internships (`/recruiter/post`) and view applicants.
   - Register as a **Student** to browse internships and apply.

---

## Notes & next steps (suggestions)
- This project is intentionally simple to help beginners. Consider adding:
  - Email verification
  - File upload for resumes (using `multer` + cloud storage)
  - Better validations and flash messages
  - Pagination and search/filter for internships
  - Deployment instructions (Heroku / Render / Railway)
- For production, secure session secrets and restrict IP access in MongoDB Atlas.

---

If you want, I can:
- Walk you through setting up a free MongoDB Atlas cluster step-by-step.
- Add resume file upload support.
- Convert the frontend to React.
- Deploy the app to a free hosting service.

Happy coding! :)
