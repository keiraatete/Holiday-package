
QuizPlatform is a national examination practice web application built with Next.js. Students can browse subjects, read learning materials, practise exam-style questions, take interactive quizzes, and track their progress — all stored in the browser with localStorage.

1. *Homepage– Introduction and quick links to all main sections
2. *Navigation bar– Responsive navbar with links to Home, Subjects, Practice, Quiz, Dashboard and Login
3. *Login & Registration – Form with validation; users stored in localStorage
4. *Dashboard – Displays quiz history, average score and progress bar read from localStorage
5. *Subjects & Learning Materials – Two subjects (Mathematics, Science) each with three topics on dynamic routes
6. *Practice Questions – Browse all exam-style questions with search and filters (subject + difficulty)
7. *Interactive Quiz– Select answers and submit; options are selectable and submit ends the quiz
8. *Automatic Quiz Marking – Score = (correct ÷ total) × 100; correct answers shown after submission
9. *Progress Tracking – Quiz results saved in localStorage and displayed on the dashboard
10. *Search & Filtering – Search box plus subject and difficulty filters on the Practice page
11. *Responsive Design – Mobile-friendly navbar (hamburger menu) and fluid grid layouts; no horizontal scrolling at phone width

Technologies
- [Next.js 15](https://nextjs.org/) – React framework with App Router
- [React 19](https://react.dev/) – UI library
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first CSS framework
- JavaScript (ES6+)
- localStorage – Browser storage for users, progress and results

## How to Install and Run

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/quiz-platform.git

# 2. Move into the project folder
cd quiz-platform

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Folder Structure

```
quiz-platform/
├── app/
│   ├── layout.js          # Shared layout with Navbar
│   ├── page.js            # Homepage
│   ├── loading.js         # Global loading UI
│   ├── error.js           # Global error UI
│   ├── dashboard/
│   │   └── page.js        # Dashboard page
│   ├── login/
│   │   └── page.js        # Login & Register page
│   ├── practice/
│   │   └── page.js        # Practice questions page
│   ├── quiz/
│   │   └── page.js        # Interactive quiz page
│   └── subjects/
│       ├── page.js        # Subjects listing page
│       └── [id]/
│           └── page.js    # Dynamic subject detail page
├── components/
│   ├── Navbar.js          # Reusable navigation bar
│   ├── SubjectCard.js     # Reusable subject card
│   ├── QuizQuestion.js    # Reusable quiz question component
│   └── ProgressBar.js     # Reusable progress bar
├── data/
│   └── subjects.js        # All subjects, topics and questions
├── public/
├── package.json
└── README.md
```

 Author
Kotaniro Atete Keira
