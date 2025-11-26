DevFinder 🔍

DevFinder is a modern, responsive React application built with Next.js and Tailwind CSS. It leverages the GitHub REST API to allow users to search for GitHub profiles and instantly visualize key developer statistics, user details, and their latest repositories.

(Note: Replace this link with a screenshot of your running app)

🚀 Features

Instant Search: Fetches GitHub user profiles asynchronously via the GitHub REST API.

Dynamic Profile Card: Displays user bio, location, blog link, Twitter handle, and company.

Visual Statistics: Clean grid layout showing follower counts, following, and public repositories.

Repository Showcase: Lists the 6 most recently updated repositories with language badges and star counts.

Robust Error Handling: Graceful UI feedback for non-existent users or network errors.

Responsive UI: Fully mobile-optimized layout using Tailwind CSS utility classes.

🛠️ Tech Stack

Framework: Next.js (React)

Styling: Tailwind CSS

Icons: Lucide React

Data Source: GitHub REST API

📦 Getting Started

Follow these instructions to set up the project locally on your machine.

Prerequisites

Node.js (v14 or higher) installed.

npm or yarn package manager.

Installation

Clone the repository:

git clone [https://github.com/your-username/devfinder.git](https://github.com/your-username/devfinder.git)
cd devfinder


Install dependencies:

npm install
# Important: Ensure the icon library is installed
npm install lucide-react


Run the development server:

npm run dev


View the app:
Open your browser and navigate to http://localhost:3000.

📂 Code Structure

pages/index.js: Contains the main application logic, state management (useState), and API fetching functions.

styles/globals.css: Tailwind directives and global styles.

🔧 How It Works

The application uses a searchUser asynchronous function that performs two parallel fetch requests:

User Data: https://api.github.com/users/{username}

Repositories: https://api.github.com/users/{username}/repos?sort=updated

It manages state for loading, error, and userData to ensure a smooth user experience (UX) during data retrieval.

🔮 Future Improvements

[ ] Add Light/Dark mode toggle.

[ ] Implement pagination for repositories.

[ ] Add charts to visualize most used languages.

📝 License

This project is open source and available under the MIT License.

Built with ❤️ by [Your Name]
