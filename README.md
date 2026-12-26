# Kumbhmela-Nashik

### Nashik–Trimbakeshwar Kumbh Mela Information & Tourism Portal

A centralized digital platform that helps pilgrims, devotees and tourists access information about the Nashik–Trimbakeshwar Kumbh Mela, religious destinations, public facilities, events, transportation, accommodation and nearby attractions.

---

## 1. Project Overview

| Item               | Description                         |
| ------------------ | ----------------------------------- |
| Project Name       | Kumbhmela-Nashik                    |
| Project Type       | Full-Stack Web Application          |
| Application        | Public Information & Tourism Portal |
| Architecture       | Modular Monolith                    |
| Frontend           | React + TypeScript                  |
| Backend            | Java 21 + Spring Boot               |
| Database           | MySQL                               |
| Database Migration | Flyway                              |
| Maps               | Google Maps Platform                |
| Cloud              | AWS                                 |

### Objectives

- Centralize Kumbh Mela and visitor information.
- Help visitors discover religious and tourist destinations.
- Provide information about public facilities and services.
- Display events, announcements and important dates.
- Provide interactive maps and directions.
- Allow administrators to manage website content.
- Deliver a secure, responsive and maintainable application.

---

## 2. Project Scope

### Public Visitors

- Access the website without registration or login.
- Browse published information and announcements.
- Explore events, places and nearby attractions.
- View public-service directories.
- Access maps and visitor information.

### Administrators

- Secure administrator login.
- Access a protected dashboard.
- Manage website content and records.
- Upload and manage images.
- Create, update and delete permitted records.
- Publish and unpublish content.
- Review administrative activity through audit logs.

### Excluded Features

- Public user registration and login.
- SOS functionality.
- Emergency dispatch systems.
- Live ambulance or police dispatch.
- User live tracking.
- Emergency-response coordination.
- AI-based crowd prediction.

**Note:** Police and medical sections provide informational directories only. They are not emergency-response systems.

---

## 3. Technology Stack

### Frontend

| Technology     | Purpose                    |
| -------------- | -------------------------- |
| React          | Frontend application       |
| TypeScript     | Type safety                |
| Vite           | Development and build tool |
| Tailwind CSS   | Styling                    |
| React Router   | Routing                    |
| Axios          | API communication          |
| TanStack Query | Server-state management    |

### Backend

| Technology           | Purpose                                |
| -------------------- | -------------------------------------- |
| Java 21              | Programming language                   |
| Spring Boot          | Backend framework                      |
| Spring Web MVC       | REST APIs                              |
| Spring Security      | Admin authentication and authorization |
| Spring Data JPA      | Database access                        |
| Hibernate            | ORM                                    |
| Maven                | Build and dependency management        |
| Spring Validation    | Request validation                     |
| Flyway               | Database migrations                    |
| SpringDoc OpenAPI    | API documentation                      |
| Spring Boot Actuator | Health monitoring                      |

### Database

- MySQL 8.0
- Spring Data JPA / Hibernate
- Flyway database migrations

### Maps and Cloud

| Technology           | Purpose                   |
| -------------------- | ------------------------- |
| Google Maps Platform | Maps and directions       |
| AWS S3               | Image and media storage   |
| Amazon CloudFront    | Media delivery            |
| Docker               | Containerization          |
| AWS ECS Fargate      | Backend hosting           |
| Amazon ECR           | Container image registry  |
| Amazon RDS           | Production MySQL database |
| AWS Secrets Manager  | Secret management         |
| AWS IAM              | Access control            |
| AWS CloudWatch       | Monitoring and logs       |

**Proposed AWS region:** Mumbai (`ap-south-1`).

### Testing and Development Tools

- JUnit 5
- Mockito
- Testcontainers
- Playwright
- Postman
- Git and GitHub
- GitHub Actions
- IntelliJ IDEA
- Visual Studio Code
- MySQL Workbench
- Docker Desktop

---

## 4. System Architecture

The application follows a **Modular Monolith Architecture** with separate frontend and backend applications.

### Application Flow

```text
                 PUBLIC VISITORS
                       |
                       v
               React + TypeScript
                       |
                       v
                  REST APIs
                       |
                       v
                Spring Boot
                       |
          +------------+------------+
          |            |            |
          v            v            v
        Events       Places     Attractions
          |            |            |
          +------------+------------+
                       |
          +------------+------------+
          |            |            |
          v            v            v
      Directories  Announcements  Content
                       |
                       v
                  MySQL Database


                  ADMINISTRATOR
                       |
                       v
                  Admin Login
                       |
                       v
                Spring Security
                       |
                       v
                Admin Dashboard
                       |
                       v
               Protected Admin APIs
                       |
                       v
                 Spring Boot
```

### Architecture Principles

- Separate frontend and backend applications.
- Use modular backend components.
- Follow controller, service and repository layers.
- Use DTOs for API communication.
- Separate public and administrator APIs.
- Protect administrator endpoints on the backend.
- Use Flyway for database schema management.
- Store media in cloud object storage.
- Keep secrets outside source code.

---

## 5. Public Website Modules

### 5.1 Home Page

- Kumbh Mela introduction.
- Important announcements.
- Upcoming events.
- Featured destinations.
- Visitor information.
- Important dates and guidelines.

### 5.2 About Kumbh Mela

- History and significance.
- Nashik and Trimbakeshwar information.
- Religious traditions and rituals.
- Important bathing dates.
- Visitor guidelines and FAQs.

### 5.3 Kumbh Places and Public Facilities

- Ghats and bathing locations.
- Temples and religious places.
- Parking facilities.
- Public toilets.
- Drinking water facilities.
- Food facilities.
- Information centres.

### 5.4 Nearby Attractions

- Temples.
- Forts.
- Rivers and sangam locations.
- Nature destinations.
- Trekking locations.
- Dams and water bodies.

Kumbh Places and Nearby Attractions remain separate modules.

### 5.5 Police and Security Directory

- Publicly listed police stations.
- Officially published assistance centres.
- Verified public contact details.
- Addresses and directions.
- Public safety guidelines.

### 5.6 Medical Facilities

- Government and private hospitals.
- Primary health centres.
- Officially published medical camps.
- Publicly listed ambulance information.
- Verified addresses and contact details.

### 5.7 Transportation

- Railway stations.
- Bus stations.
- Airport connectivity.
- Local transportation.
- Parking locations.
- Travel directions.

### 5.8 Accommodation

- Hotels.
- Lodges.
- Guest houses.
- Addresses and contact details.
- Location information.

### 5.9 Events and Activities

- Event name and description.
- Date and time.
- Event location.
- Category.
- Poster or image.
- Publication status.

### 5.10 Visitor Guide

- Travel planning.
- Visitor guidelines.
- What to carry.
- Local food and shopping.
- Transportation guidance.
- Accommodation guidance.
- Frequently asked questions.

### 5.11 Interactive Maps

Google Maps integration will provide:

- Location markers.
- Category filters.
- Location details.
- Directions.
- Links to destination pages.

---

## 6. Administrator Dashboard

Only authorized administrators can access the dashboard.

### Admin Modules

- Dashboard overview.
- Events management.
- Kumbh Places management.
- Nearby Attractions management.
- Police directory management.
- Medical directory management.
- Transportation management.
- Accommodation management.
- Announcements management.
- Media management.
- Visitor Guide and website content.
- Audit history.

### Admin Operations

- Create, view, update and delete records.
- Upload images.
- Save drafts.
- Publish and unpublish content.
- Search and filter records.
- Maintain verification information.

The initial implementation will support one super administrator. The architecture can later support additional roles.

---

## 7. Database Management

**Database name:** `kumbhmela_nashik`

### Database Rules

- MySQL is the primary relational database.
- Flyway manages all schema changes.
- Hibernate handles entity persistence.
- Use primary keys and foreign keys.
- Add indexes for frequently queried fields.
- Maintain creation and update timestamps.
- Use publication status for content visibility.
- Store image metadata and object keys in MySQL.
- Store actual media files in AWS S3.

### Flyway Rules

1. Create versioned SQL migration files.
2. Never modify an already-applied migration.
3. Never delete Flyway history records to bypass errors.
4. Create a new migration for every schema change.
5. Use `ddl-auto=validate`.
6. Test migrations before production deployment.

---

## 8. API Structure

Base API path:

```text
/api/v1
```

### Public APIs

```http
GET /api/v1/public/events
GET /api/v1/public/events/{id}

GET /api/v1/public/places
GET /api/v1/public/places/{id}

GET /api/v1/public/attractions
GET /api/v1/public/attractions/{id}

GET /api/v1/public/directories/police
GET /api/v1/public/directories/medical
GET /api/v1/public/directories/transport
GET /api/v1/public/directories/accommodation

GET /api/v1/public/announcements
GET /api/v1/public/content
```

### Administrator APIs

```http
POST /api/v1/admin/auth/login

GET /api/v1/admin/dashboard

POST /api/v1/admin/events
PUT /api/v1/admin/events/{id}
DELETE /api/v1/admin/events/{id}

POST /api/v1/admin/places
PUT /api/v1/admin/places/{id}
DELETE /api/v1/admin/places/{id}
```

These are planned API conventions, not implemented endpoints.

### API Standards

- Public APIs return published and approved content only.
- Admin APIs require authentication and authorization.
- Validate incoming requests.
- Use DTOs for requests and responses.
- Implement pagination and filtering.
- Provide consistent error responses.
- Document APIs using OpenAPI.

---

## 9. Security

Security must be implemented at both application and infrastructure levels.

### Application Security

- Spring Security for administrator access.
- Secure password hashing.
- Backend authorization checks.
- Input validation.
- Login rate limiting.
- Appropriate CSRF protection.
- Explicit CORS configuration.
- Secure session or token handling.
- Audit logging.

### Database Security

- Separate local and production databases.
- Use dedicated database users.
- Apply least-privilege permissions.
- Never hardcode credentials.
- Restrict database network access.
- Maintain backups.

### Cloud and Repository Security

- Use AWS IAM permissions.
- Store production secrets in AWS Secrets Manager.
- Use encryption where appropriate.
- Enable HTTPS.
- Restrict API keys.
- Never commit passwords, private keys or credentials.
- Never expose private backend secrets through frontend environment variables.

---

## 10. Image and Media Management

AWS S3 will store application images and media.

### Media Types

- Event posters.
- Temple images.
- Attraction images.
- Kumbh location images.
- Website banners.
- Visitor guide images.

### Upload Requirements

- Only authorized administrators can upload media.
- Validate file content, MIME type and size.
- Use unique object keys.
- Store metadata in MySQL.
- Use CloudFront for public media delivery where appropriate.
- Do not expose private documents through public URLs.

---

## 11. Google Maps Configuration

Google Maps Platform will be used for maps and directions.

### Requirements

- Create a Google Cloud project.
- Enable only required Maps APIs.
- Configure billing.
- Restrict browser API keys by HTTP referrer.
- Restrict keys to required APIs.
- Use separate server credentials where necessary.
- Never commit unrestricted API keys.

---

## 12. Testing Strategy

### Backend Testing

- JUnit 5 for unit tests.
- Mockito for dependency mocking.
- Spring Boot integration tests.
- Repository tests.
- Security tests.
- API validation tests.
- Testcontainers for database testing.

### Frontend Testing

- Component testing.
- Route testing.
- Form validation.
- API integration.
- Responsive layout testing.
- Playwright end-to-end testing.

### Important Test Cases

- Public visitors can access published content without login.
- Public visitors cannot access admin APIs.
- Admin authentication works correctly.
- Unauthorized users cannot modify content.
- Draft content remains hidden from public APIs.
- Invalid uploads are rejected.
- Pagination and filtering work correctly.
- Maps display the correct locations.

---

## 13. Local Development Setup

### Required Software

| Software       | Version                |
| -------------- | ---------------------- |
| Java JDK       | 21                     |
| Maven          | 3.9+                   |
| Node.js        | Compatible LTS release |
| npm            | Bundled with Node.js   |
| MySQL          | 8.0+                   |
| Git            | Stable release         |
| Docker Desktop | Current stable release |

### Verify Installation

```bash
java -version
mvn -version
node -v
npm -v
git --version
docker --version
```

### Backend Setup

```bash
cd backend
mvn clean compile
mvn test
mvn spring-boot:run
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Environment Configuration

Example backend environment variables:

```env
SPRING_PROFILES_ACTIVE=local

DB_URL=jdbc:mysql://localhost:3306/kumbhmela_nashik
DB_USERNAME=
DB_PASSWORD=

ADMIN_BOOTSTRAP_USERNAME=
ADMIN_BOOTSTRAP_PASSWORD=

AWS_REGION=ap-south-1
AWS_S3_BUCKET=

CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Example frontend configuration:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_GOOGLE_MAPS_API_KEY=
```

Never commit actual credentials or private keys.

---

## 14. Deployment

### Planned Production Infrastructure

- React frontend hosted as static assets.
- CloudFront for frontend and media delivery.
- Spring Boot backend hosted on AWS ECS Fargate.
- Docker images stored in Amazon ECR.
- Amazon RDS for MySQL.
- AWS S3 for media.
- AWS Secrets Manager for secrets.
- CloudWatch for monitoring.
- Route 53 for DNS.
- AWS Certificate Manager for HTTPS.

### Deployment Process

1. Configure AWS account and permissions.
2. Configure production database.
3. Configure S3 storage.
4. Build frontend production assets.
5. Build backend Docker image.
6. Push image to ECR.
7. Deploy backend to ECS.
8. Configure ALB and CloudFront.
9. Configure domain and HTTPS.
10. Perform production testing.

Deployment depends on budget and AWS account configuration.

---

## 15. Development Standards

### Backend

- Follow Java naming conventions.
- Use constructor injection.
- Keep controllers thin.
- Put business logic in services.
- Use repositories for persistence.
- Use DTOs for API communication.
- Implement centralized exception handling.
- Use transactions appropriately.

### Frontend

- Use functional React components.
- Use TypeScript types and interfaces.
- Build reusable UI components.
- Separate API logic from UI components.
- Use TanStack Query for server state.
- Handle loading, empty and error states.
- Keep public and admin layouts separate.

### Git Commit Examples

```text
feat: add events listing API
feat: implement admin authentication
feat: add nearby attractions page
fix: correct event filtering
security: protect admin APIs
docs: update database configuration
```

---

## 16. Project Development Phases

| Phase              | Work                                        |
| ------------------ | ------------------------------------------- |
| 1. Foundation      | Requirements, architecture and environment  |
| 2. Backend         | Database, migrations, security and APIs     |
| 3. Frontend        | Public website and navigation               |
| 4. Content Modules | Events, places, attractions and directories |
| 5. Admin Dashboard | Authentication and content management       |
| 6. Integration     | Maps, media and API integration             |
| 7. Testing         | Functional, security and responsive testing |
| 8. Deployment      | Docker, AWS and production verification     |

Complete and test each module before moving to the next major module.

---

## 17. Current Project Status

| Component                   | Status               |
| --------------------------- | -------------------- |
| Project scope               | Defined              |
| Technology stack            | Selected             |
| Architecture                | Planned              |
| Initial folder structure    | Created              |
| Backend Maven configuration | Created              |
| Java 21 configuration       | Verified             |
| Spring Boot entry point     | Created and compiled |
| MySQL configuration         | Pending              |
| Flyway migrations           | Pending              |
| Backend modules             | Pending              |
| Frontend initialization     | Pending              |
| Admin authentication        | Pending              |
| Google Maps integration     | Pending              |
| AWS deployment              | Pending              |
| Testing                     | Pending              |

A planned feature must not be described as implemented until it has been developed and tested.

---

## 18. Important Project Rules

1. The official project name is **Kumbhmela-Nashik**.
2. The project is an information and tourism portal.
3. Public visitors do not need accounts.
4. Only administrators authenticate.
5. Do not introduce public registration or login.
6. Do not introduce SOS or emergency dispatch.
7. Police and medical modules are informational directories.
8. Keep Kumbh Places and Nearby Attractions separate.
9. Use React and TypeScript for the frontend.
10. Use Java 21 and Spring Boot for the backend.
11. Use MySQL and Flyway for database management.
12. Use `ddl-auto=validate`.
13. Store images in AWS S3.
14. Protect administrator APIs on the backend.
15. Keep secrets outside the repository.
16. Use verified information for public-service listings.
17. Maintain a modular monolith architecture initially.
18. Test completed functionality before expanding the project.

---

## Final Objective

Kumbhmela-Nashik aims to become a centralized, secure and responsive digital information platform for the Nashik–Trimbakeshwar Kumbh Mela.

The platform will help visitors explore religious destinations, understand events, plan transportation and accommodation, locate public facilities, discover nearby attractions and access reliable visitor information through one organized website.

**Project:** Kumbhmela-Nashik  
**Architecture:** React + Spring Boot + MySQL  
**Database Management:** Flyway  
**Maps:** Google Maps Platform  
**Cloud Infrastructure:** AWS  
**Application Type:** Public Information and Tourism Portal with Administrator Content Management
