This project is a MERN stack application that allows an Admin to log in, manage agents, upload CSV/Excel files, and automatically distribute tasks equally among agents.

Each uploaded record is assigned to an agent and stored in MongoDB, and the distributed lists can be viewed on the frontend.



The application demonstrates authentication, file handling, data processing, and frontend-backend integration using modern web technologies.



🛠 Tech Stack

Backend



Node.js



Express.js



MongoDB



Mongoose



JWT (JSON Web Token) – Authentication



bcryptjs – Password hashing



Multer – File upload



csv-parser / xlsx – CSV \& Excel parsing



Frontend



React.js (Vite)



React Router



Fetch API



Vite Proxy for API communication



✨ Features Implemented

🔐 Admin Authentication



Admin login using email \& password



JWT-based authentication



Secure password hashing with bcrypt



👤 Agent Management



Create agents (name, email, mobile, password)



List all agents



View tasks assigned to each agent



📂 CSV / Excel Upload



Upload .csv, .xls, .xlsx files



File validation



Read and parse uploaded files



🔄 Task Distribution Logic



Automatically distributes records equally among agents



Handles remainder records sequentially



Stores distributed tasks in MongoDB



📊 Frontend Display



Dashboard after login



Upload CSV from UI



View distributed tasks per agent in table format



⚙️ Backend Setup

1️⃣ Navigate to backend folder

cd backend



2️⃣ Install dependencies

npm install



3️⃣ Create .env file

MONGO\_URI=mongodb://127.0.0.1:27017/mern\_machine\_test

JWT\_SECRET=your\_jwt\_secret\_key



4️⃣ Start backend server

npm run dev





Backend runs on:



http://localhost:5000



⚙️ Frontend Setup

1️⃣ Navigate to frontend folder

cd frontend



2️⃣ Install dependencies

npm install



3️⃣ Start frontend server

npm run dev





Frontend runs on:



http://localhost:5173



🔁 API Endpoints

Authentication



POST /api/auth/login – Admin login



Agents



POST /api/agents – Create agent



GET /api/agents – List agents



GET /api/agents/:id/tasks – View tasks for an agent



Upload



POST /api/upload – Upload CSV/Excel and distribute tasks

