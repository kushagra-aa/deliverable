# Deliverable

## Tech Stack

- Django Rest Framework
- ReactJS

## Getting Started

### Prerequisites

Install the following:

- Docker Desktop
- Git

Clone the project:

```sh
git clone https://github.com/kushagra/deliverable.git
cd deliverable
```

Environment Variables

Backend (`server/.env`)

```bash
DJANGO_SECRET=<your-secret>
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Frontend (`dashboard-app/.env`)

```sh
VITE_API_URL=http://localhost:8000
```

### Running the Project Locally

Start the services:

```sh
docker compose up --build
```

Once the build completes, the services will be available at:

| Service         | URL                                            |
| --------------- | ---------------------------------------------- |
| Django API      | [http://localhost:8000](http://localhost:8000) |
| React Dashboard | [http://localhost:5173](http://localhost:5173) |

#### OR could run separately

- BackEnd: `pip install -r requirements.txt` -> `python manage.py runserver`
- FrontEnd: `npm i` -> `npm run dev`

### Default Users

After the backend starts, use these test users to log in.

#### Admin User

```bash
username: admin
password: admin1234#
role: ADMIN
```

#### Business User

```bash
username: businessmano
password: admin1234#
role: BUSINESS
```

#### Driver User

```bash
username: drivermano
password: admin1234#
role: DRIVER
```

If not created automatically in your setup, you may create them using Django Admin:

```sh
docker exec -it deliverables_backend python manage.py createsuperuser
```

Backend runs at:

```bash
http://localhost:8000/admin/
```

## API Overview

Important endpoints:

| Endpoint                   | Method   | Description                 |
| -------------------------- | -------- | --------------------------- |
| `/auth/login/`             | POST     | Get JWT access token        |
| `/auth/register/`          | POST     | Register business/driver    |
| `/orders/`                 | GET/POST | List and create orders      |
| `/orders/:id/accept/`      | POST     | Driver accepts order        |
| `/orders/:id/next_status/` | POST     | Move to next workflow state |

## Project Structure

```txt
deliverables/
  server/       Django project
  dashboard-app/      React dashboard
  docker-compose.yml
```
