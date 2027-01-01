# NoteNest – Full Stack Notes Application

## Project Overview
NoteNest is a full-stack notes management application that allows users to create, view and delete notes.

## Features
- Create notes with a title and description.
- View saved notes.
- Delete notes.
- Frontend and backend communication through REST APIs.

## Technologies Used
- HTML, CSS and JavaScript
- Node.js and Express.js
- Docker and Docker Compose
- Git and GitHub
- GitHub Actions
- Docker Hub
- AWS EC2
- Ubuntu Linux

## Project Structure
- backend/ – Backend source code and Dockerfile
- frontend/ – Frontend source code, Nginx configuration and Dockerfile
- .github/workflows/ – GitHub Actions deployment workflow
- docker-compose.yml – Container configuration
- README.md – Project documentation

## API Endpoints
| Method | Endpoint | Description |
| GET | /api/notes | View notes |
| POST | /api/notes | Create a note |
| DELETE | /api/notes/:id | Delete a note |
| GET | /api/health | Backend health check |

## Run Locally
Clone the repository:

    git clone https://github.com/rissmmmaaa/devops-notes.git
    cd devops-notes

Build and run:

    docker compose up --build -d

Open http://localhost:8080

## CI/CD Pipeline
GitHub Actions automatically:
1. Checks out the source code.
2. Builds frontend and backend Docker images.
3. Pushes images to Docker Hub.
4. Connects to AWS EC2 using SSH.
5. Pulls the latest images and deploys the application.

GitHub Secrets are used for sensitive credentials.

## AWS Deployment
Live URL: http://3.107.24.128:8082

Frontend port: 8082
Backend port: 5000 (internal Docker network)

## Testing
- Tested note creation and deletion.
- Verified frontend and backend communication.
- Verified Docker containers on EC2.
- Verified GitHub Actions deployment.
- Verified an automatic deployment after pushing a code change.

## Database
Notes are stored in backend in-memory storage. A separate database is not configured.
