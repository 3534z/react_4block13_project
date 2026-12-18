# RealWorld Blog

A blogging application built with React and TypeScript as part of an educational project. The application allows users to browse, create, edit, delete, and favorite articles, as well as manage their personal profiles.

## Live Demo

[View the live application on Vercel](https://react-4block13-project1.vercel.app/)

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- React Hook Form
- Context API
- REST API
- CSS
- ESLint
- Git & GitHub
- Vercel

## Features

- Browse articles with pagination.
- View individual articles.
- Markdown rendering.
- User registration and authentication.
- Persistent authentication using localStorage.
- User profile page.
- Edit account settings.
- Logout functionality.
- Protected routes.
- Create, edit, and delete articles.
- Add article tags.
- Favorite and unfavorite articles.
- Persistent favorite status.
- Form validation.
- API error handling.
- Loading states.

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your machine.

### Installation

1. Clone the repository:

   `git clone https://github.com/3534z/react_4block13_project.git`

2. Navigate to the project directory:

   `cd react_4block13_project`

3. Install dependencies:

   `npm install`

4. Start the development server:

   `npm run dev`

5. Open the URL displayed in the terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check code quality |

## API

The application uses the RealWorld REST API.

- [API Base URL](https://realworld.habsida.net/api)
- [API Documentation](https://realworld-docs.netlify.app/specifications/backend/endpoints/)

## Deployment

The application is deployed on Vercel and configured to support client-side routing and direct navigation to nested routes.

The project also supports deployment to GitHub Pages.

## Known Limitations

The API may not persist changes to article tags when updating an existing article.

## Project Status

Completed — all four stages of the RealWorld Blog educational project have been implemented.