# Kumbhmela-Nashik

### Smart Kumbh Mela Information & Tourism Portal

A centralized digital information and tourism platform designed to help pilgrims, devotees, and tourists explore and access reliable information about the Nashik–Trimbakeshwar Kumbh Mela.

The platform provides information about religious destinations, Kumbh locations, public facilities, events, transportation, accommodation, medical facilities, publicly available police assistance information, and nearby tourist attractions.

---

## 1. Project Overview

**Project Name:** Kumbhmela-Nashik

**Project Type:** Full-Stack Web Application

**Architecture:** Modular Monolith

**Primary Objective:** Develop a secure, scalable, responsive, and informative digital portal for visitors attending or planning to visit the Nashik–Trimbakeshwar Kumbh Mela.

### Problem Statement

Visitors planning to attend the Kumbh Mela may need to search multiple sources to find information about religious places, bathing locations, accommodation, transportation, medical facilities, public services, and local attractions.

Kumbhmela-Nashik aims to bring this information together in one centralized platform with an organized interface, searchable listings, interactive maps, and an administrator-managed content system.

### Project Goals

- Provide centralized and organized Kumbh Mela information.
- Help visitors discover religious and tourism destinations.
- Provide information about public facilities and visitor services.
- Display events, activities, announcements, and important dates.
- Provide location information and map-based navigation.
- Maintain reliable and verified public-service information.
- Allow administrators to manage and publish website content.
- Provide a responsive experience across desktop, tablet, and mobile devices.
- Build a secure backend and maintainable application architecture.

---

## 2. Important Product Scope and Boundaries

These decisions define what the application is and prevent scope confusion during future development.

### Public visitors

- Visitors can access the website without registering or logging in.
- No public user accounts.
- No user registration or user login.
- No user-specific bookmarks or preferences.
- No requirement for visitors to maintain an account.

### Administrator access

- Only administrators can authenticate.
- Admin dashboard and management APIs must be protected.
- Authorization must be enforced on the backend.
- Administrators can create, update, delete, review, and publish permitted content.
- Admin activity should be recorded through audit logs.

### Explicitly excluded features

The following are not part of this project's scope:

- Public user registration and login.
- SOS functionality.
- Emergency dispatch systems.
- Live ambulance or police dispatch.
- User live tracking.
- Real-time emergency-response coordination.
- Crowd prediction or AI-based crowd-density monitoring.

**Important distinction:** Police and medical sections are informational directories. They do not provide emergency dispatch or guarantee real-time emergency assistance.

Only publicly approved and verified police/security information should be published. Sensitive security deployment details, checkpoints, and personnel arrangements must not be exposed.

---

## 3. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Frontend application |
| Vite | Development server and build tool |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive UI |
| React Router | Client-side routing |
| Axios | HTTP communication |
| TanStack Query | Server-state management |
| Google Maps Platform | Maps and location integration |

### Backend

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming language |
| Spring Boot | Backend framework |
| Spring Web | REST API development |
| Spring Security | Administrator authentication and authorization |
| Spring Data JPA | Database access |
| Hibernate | ORM |
| Maven | Dependency and build management |
| Spring Validation | Request validation |
| Flyway | Database version control |
| SpringDoc OpenAPI | API documentation |

### Database

- MySQL 8.4 LTS
- Flyway database migrations
- JPA/Hibernate
- Relational database design

### Cloud and Infrastructure

| Technology | Purpose |
|---|---|
| AWS S3 | Image and media storage |
| Amazon CloudFront | Content delivery |
| AWS ECS Fargate | Backend container hosting |
| Amazon ECR | Docker image registry |
| Amazon RDS | Managed MySQL database |
| AWS Secrets Manager | Secure application secrets |
| AWS IAM | Cloud permissions |
| AWS KMS | Encryption key management |
| Application Load Balancer | Backend traffic routing |
| AWS CloudWatch | Logs and monitoring |
| Route 53 | DNS management |
| AWS Certificate Manager | HTTPS certificates |
| AWS WAF | Web application firewall |

**Proposed AWS region:** Mumbai (`ap-south-1`).

Actual AWS services, pricing, region availability, and account configuration must be verified before deployment.

### Development and Testing Tools

- IntelliJ IDEA
- Visual Studio Code
- MySQL Workbench
- Git and GitHub
- Postman
- Docker Desktop
- Maven
- JUnit 5
- Mockito
- Testcontainers
- Playwright

---

## 4. System Architecture

The application will follow a modular monolith architecture.

The frontend and backend will be separate applications.

### High-level architecture

```text
                 PUBLIC VISITORS
                        |
                        v
              React + Vite Frontend
                        |
               Public Website Routes
                        |
                        v
                REST API Layer
                        |
                        v
              Spring Boot Backend
                        |
       +----------------+----------------+
       |                |                |
       v                v                v
   Events Module   Places Module   Attractions Module
       |                |                |
       +----------------+----------------+
                        |
       +----------------+----------------+
       |                |                |
       v                v                v
  Directories       Announcements    Content Module
                        |
                        v
                 Service Layer
                        |
                        v
                Repository Layer
                        |
                        v
                   MySQL DB


              ADMINISTRATOR
                    |
                    v
             Admin Login Page
                    |
                    v
           Spring Security Layer
                    |
                    v
             Admin Dashboard
                    |
                    v
          Protected Admin REST APIs
                    |
                    v
             Spring Boot Backend
```

### Architecture principles

1. Keep frontend and backend independently maintainable.
2. Use a modular monolith rather than microservices initially.
3. Separate controller, service, repository, entity, DTO, and mapper responsibilities.
4. Separate public APIs from administrator APIs.
5. Protect administrator APIs through Spring Security.
6. Use DTOs for API communication.
7. Use Flyway for every database schema change.
8. Store images in cloud object storage.
9. Keep application secrets outside source code.
10. Design modules so they can evolve independently.

---

## 5. Main Public Website Modules

### 5.1 Home Page

The homepage will act as the primary entry point.

Expected sections:

- Hero section and Kumbh introduction.
- Important announcements.
- Upcoming events.
- Featured religious destinations.
- Featured nearby attractions.
- Visitor information.
- Important dates and guidelines.
- Quick links to major modules.
- Navigation to maps and public facilities.

### 5.2 About Kumbh Mela

Information about:

- History of Kumbh Mela.
- Religious and cultural significance.
- Nashik and Trimbakeshwar locations.
- Traditions and rituals.
- Important bathing dates.
- Visitor guidelines.
- Frequently asked questions.

Dates and official arrangements must be verified through reliable sources before publication.

### 5.3 Kumbh Places and Public Facilities

This module covers locations and facilities directly relevant to visitors attending the Kumbh.

Examples:

- Ghats.
- Bathing locations.
- Temples and religious places.
- Parking areas.
- Public toilets.
- Drinking water facilities.
- Food facilities.
- Information centres.
- Other publicly available visitor facilities.

### 5.4 Nearby Attractions

A separate tourism-oriented module covering:

- Temples.
- Forts.
- Rivers and sangam locations.
- Nature destinations.
- Trekking destinations.
- Dams and water bodies.
- Scenic locations.
- Other nearby tourist attractions.

**Design rule:** Kumbh Places and Nearby Attractions must remain separate content categories, even if they share common map components.

### 5.5 Police and Security Information

Publicly available information about:

- Police stations.
- Officially published police assistance centres.
- Public safety guidelines.
- Verified public contact details.
- Addresses and map directions.

This is an informational directory only. It must not be represented as a live security or emergency-response platform.

### 5.6 Medical Facilities

Information about:

- Government hospitals.
- Private hospitals.
- Primary health centres.
- Officially published medical camps.
- Publicly listed ambulance service information.
- Addresses.
- Contact details.
- Map locations.

Medical and emergency-service information must be verified before publication and should include a last-verified date wherever practical.

### 5.7 Transportation

Information about:

- Railway stations.
- Bus stations.
- Airport connectivity.
- Local transportation.
- Public transport information.
- Parking locations.
- Travel directions.

### 5.8 Accommodation

Information about:

- Hotels.
- Lodges.
- Guest houses.
- Other visitor accommodation.
- Addresses.
- Contact information.
- Location and directions.

Listings must not imply official endorsement unless that endorsement has been verified.

### 5.9 Events and Activities

Information about religious and cultural activities.

Expected event fields:

- Event name.
- Description.
- Event date.
- Start and end time.
- Location.
- Poster or image.
- Event category.
- Publication status.

### 5.10 Visitor Guide

Information to help visitors plan their visit.

Expected content:

- Travel planning.
- Visitor guidelines.
- What to carry.
- Local food.
- Local shopping.
- Weather and seasonal considerations.
- Accommodation guidance.
- Transportation guidance.
- Frequently asked questions.

### 5.11 Maps

Google Maps integration with categories and filters for:

- Ghats and religious places.
- Nearby attractions.
- Police and publicly listed assistance locations.
- Hospitals and medical facilities.
- Parking.
- Transportation.
- Accommodation.
- Food and public facilities.

Map features may include:

- Location markers.
- Category filters.
- Location information windows.
- Directions through Google Maps.
- Links to detailed location pages.

Google Maps API keys must be restricted appropriately.

---

## 6. Administrator Dashboard

The administrator dashboard is the content-management interface.

Only authorized administrators can access it.

### Planned admin sections

1. Dashboard overview.
2. Events management.
3. Kumbh Places management.
4. Nearby Attractions management.
5. Police directory management.
6. Medical directory management.
7. Transportation management.
8. Accommodation management.
9. Announcements management.
10. Media and image management.
11. Visitor guide management.
12. Website content management.
13. Administrator management, if multiple admin accounts are introduced.
14. Audit history.

### Admin functionality

- Create records.
- View records.
- Update records.
- Delete records.
- Upload images.
- Preview content.
- Save drafts.
- Publish content.
- Unpublish content.
- Search and filter records.
- Track important content updates.
- Maintain last-verified information for public-service directories.

### Admin roles

Initial implementation can start with one super administrator.

The authorization design should allow additional roles later, such as:

- Super Admin.
- Content Admin.
- Events Admin.
- Directory Admin.

Role-based permissions must be enforced by the backend, not just the frontend.

---

## 7. Repository Folder Structure

The repository is organized into independent frontend, backend, documentation, and infrastructure sections.

```text
Kumbhmela-Nashik/
│
├── README.md
├── .gitignore
├── .editorconfig
├── .env.example
│
├── docs/
│   ├── architecture/
│   │   ├── system-overview.md
│   │   ├── architecture-decisions.md
│   │   └── component-design.md
│   │
│   ├── api/
│   │   ├── api-conventions.md
│   │   └── api-specification.md
│   │
│   ├── database/
│   │   ├── er-diagram.md
│   │   ├── database-design.md
│   │   └── migration-conventions.md
│   │
│   ├── deployment/
│   │   ├── local-setup.md
│   │   ├── aws-deployment.md
│   │   └── production-checklist.md
│   │
│   └── security/
│       ├── security-baseline.md
│       └── secrets-management.md
│
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── providers/
│   │   │   └── router/
│   │   │
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   └── styles/
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   ├── maps/
│   │   │   └── feedback/
│   │   │
│   │   ├── features/
│   │   │   ├── home/
│   │   │   │   ├── components/
│   │   │   │   └── pages/
│   │   │   │
│   │   │   ├── about/
│   │   │   │   └── pages/
│   │   │   │
│   │   │   ├── events/
│   │   │   │   ├── api/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks/
│   │   │   │   ├── pages/
│   │   │   │   └── types/
│   │   │   │
│   │   │   ├── places/
│   │   │   │   ├── api/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks/
│   │   │   │   ├── pages/
│   │   │   │   └── types/
│   │   │   │
│   │   │   ├── attractions/
│   │   │   │   ├── api/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks/
│   │   │   │   ├── pages/
│   │   │   │   └── types/
│   │   │   │
│   │   │   ├── directories/
│   │   │   │   ├── police/
│   │   │   │   ├── medical/
│   │   │   │   ├── transport/
│   │   │   │   └── accommodation/
│   │   │   │
│   │   │   ├── visitor-guide/
│   │   │   │   └── pages/
│   │   │   │
│   │   │   ├── announcements/
│   │   │   │   ├── api/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks/
│   │   │   │   └── types/
│   │   │   │
│   │   │   ├── search/
│   │   │   │
│   │   │   └── admin/
│   │   │       ├── auth/
│   │   │       ├── dashboard/
│   │   │       ├── events/
│   │   │       ├── places/
│   │   │       ├── attractions/
│   │   │       ├── directories/
│   │   │       ├── announcements/
│   │   │       ├── media/
│   │   │       └── content/
│   │   │
│   │   ├── lib/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── in/
│   │   │   │       └── kumbhconnect/
│   │   │   │           └── KumbhConnect/
│   │   │   │               ├── config/
│   │   │   │               ├── security/
│   │   │   │               ├── admin/
│   │   │   │               │   └── auth/
│   │   │   │               │
│   │   │   │               ├── common/
│   │   │   │               │   ├── exception/
│   │   │   │               │   ├── response/
│   │   │   │               │   ├── audit/
│   │   │   │               │   └── storage/
│   │   │   │               │
│   │   │   │               └── modules/
│   │   │   │                   ├── events/
│   │   │   │                   │   ├── controller/
│   │   │   │                   │   ├── service/
│   │   │   │                   │   ├── repository/
│   │   │   │                   │   ├── entity/
│   │   │   │                   │   ├── dto/
│   │   │   │                   │   └── mapper/
│   │   │   │                   │
│   │   │   │                   ├── places/
│   │   │   │                   │   ├── controller/
│   │   │   │                   │   ├── service/
│   │   │   │                   │   ├── repository/
│   │   │   │                   │   ├── entity/
│   │   │   │                   │   ├── dto/
│   │   │   │                   │   └── mapper/
│   │   │   │                   │
│   │   │   │                   ├── attractions/
│   │   │   │                   │   ├── controller/
│   │   │   │                   │   ├── service/
│   │   │   │                   │   ├── repository/
│   │   │   │                   │   ├── entity/
│   │   │   │                   │   ├── dto/
│   │   │   │                   │   └── mapper/
│   │   │   │                   │
│   │   │   │                   ├── directories/
│   │   │   │                   │   ├── police/
│   │   │   │                   │   ├── medical/
│   │   │   │                   │   ├── transport/
│   │   │   │                   │   └── accommodation/
│   │   │   │                   │
│   │   │   │                   ├── announcements/
│   │   │   │                   │   ├── controller/
│   │   │   │                   │   ├── service/
│   │   │   │                   │   ├── repository/
│   │   │   │                   │   ├── entity/
│   │   │   │                   │   └── dto/
│   │   │   │                   │
│   │   │   │                   └── content/
│   │   │   │                       ├── controller/
│   │   │   │                       ├── service/
│   │   │   │                       ├── repository/
│   │   │   │                       ├── entity/
│   │   │   │                       └── dto/
│   │   │   │
│   │   │   └── resources/
│   │   │       ├── db/
│   │   │       │   └── migration/
│   │   │       └── static/
│   │   │
│   │   └── test/
│   │       ├── java/
│   │       └── resources/
│   │
│   ├── pom.xml
│   └── Dockerfile
│
├── infra/
│   ├── docker/
│   ├── aws/
│   ├── scripts/
│   └── monitoring/
│
└── .github/
    └── workflows/
```

**Note:** This is the planned logical structure. Some files and folders will be created as their modules are implemented. The current scaffold uses the Java package path shown above; package naming should be standardized before backend implementation.

---

## 8. Local Development Requirements

Install the following before starting development.

### Required software

| Software | Requirement |
|---|---|
| Java JDK | Java 21 |
| Maven | Maven 3.9+ |
| Node.js | Current compatible LTS release |
| npm | Bundled with Node.js |
| MySQL | MySQL 8.4 LTS |
| Git | Latest stable version |
| IDE | IntelliJ IDEA / VS Code |
| API testing | Postman |
| Container tooling | Docker Desktop |

### Optional tools

- MySQL Workbench.
- AWS CLI.
- GitHub CLI.
- Google Cloud Console access for Google Maps Platform configuration.
- AWS account for cloud deployment.

### Verify installations

```bash
java -version
mvn -version
node -v
npm -v
git --version
docker --version
```

---

## 9. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run the production preview:

```bash
npm run preview
```

### Frontend configuration

The frontend should use environment variables for public configuration.

Example `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_GOOGLE_MAPS_API_KEY=
```

Important:

- Never place private backend secrets in frontend environment variables.
- Any variable prefixed with `VITE_` is exposed in the browser bundle.
- Restrict the Google Maps browser key by website referrer and enabled APIs.
- Keep public and admin routes logically separated.
- Do not treat frontend route protection as a substitute for backend authorization.

---

## 10. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Build the project:

```bash
mvn clean install
```

Run the application:

```bash
mvn spring-boot:run
```

Run tests:

```bash
mvn test
```

Build the application JAR:

```bash
mvn clean package
```

The backend will use port `8080` by default unless configured otherwise.

### Backend configuration

Use environment variables or an appropriate local configuration mechanism.

Example:

```env
SPRING_PROFILES_ACTIVE=local

DB_URL=jdbc:mysql://localhost:3306/kumbhmela_nashik
DB_USERNAME=
DB_PASSWORD=

ADMIN_BOOTSTRAP_USERNAME=
ADMIN_BOOTSTRAP_PASSWORD=

AWS_REGION=ap-south-1
AWS_S3_BUCKET=

GOOGLE_MAPS_SERVER_KEY=

CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Never commit actual credentials or secrets.

---

## 11. Database Setup

### Database name

```sql
CREATE DATABASE kumbhmela_nashik;
```

The application will connect to this database through Spring Boot configuration.

### Database rules

- MySQL is the primary relational database.
- Flyway manages all schema migrations.
- JPA/Hibernate manages entity persistence.
- Use proper primary keys and foreign keys.
- Add indexes for frequently queried fields.
- Use appropriate constraints and data types.
- Use timestamps for record creation and updates.
- Use publication status for content visibility.
- Store media metadata and object keys rather than image binary data in database tables.

### Flyway migration structure

```text
backend/src/main/resources/db/migration/
│
├── V1__create_admin_tables.sql
├── V2__create_events_tables.sql
├── V3__create_places_tables.sql
├── V4__create_attractions_tables.sql
├── V5__create_directories_tables.sql
├── V6__create_announcements_tables.sql
└── V7__create_content_tables.sql
```

These are illustrative migration names. Actual versions and table definitions must follow the approved database design.

### Critical migration rules

1. Never modify an already-applied migration.
2. Never delete Flyway history records to bypass migration errors.
3. Create a new migration for every schema change.
4. Use `ddl-auto=validate` rather than `ddl-auto=update`.
5. Test migrations on both clean and existing databases.
6. Review SQL changes before applying them to production.

---

## 12. API Structure

The backend REST API will use the versioned base path:

```text
/api/v1
```

### Public API examples

```text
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

### Administrator API examples

```text
POST   /api/v1/admin/auth/login

GET    /api/v1/admin/dashboard

POST   /api/v1/admin/events
PUT    /api/v1/admin/events/{id}
DELETE /api/v1/admin/events/{id}

POST   /api/v1/admin/places
PUT    /api/v1/admin/places/{id}
DELETE /api/v1/admin/places/{id}

POST   /api/v1/admin/attractions
PUT    /api/v1/admin/attractions/{id}
DELETE /api/v1/admin/attractions/{id}
```

These are planned endpoint conventions, not claims that the endpoints are already implemented.

### API rules

- Public APIs expose published and approved records only.
- Admin APIs require authentication and authorization.
- Validate all incoming requests.
- Use DTOs for requests and responses.
- Implement pagination and filtering where appropriate.
- Return consistent error responses.
- Avoid exposing internal entity fields.
- Document APIs through OpenAPI.

---

## 13. Authentication and Authorization

Only administrators authenticate.

### Security requirements

- Secure password hashing using BCrypt or Argon2.
- Protected admin routes.
- Server-side role and permission validation.
- Login rate limiting.
- Secure session or token handling.
- Explicit CORS allowlist.
- Appropriate CSRF protection based on the authentication mechanism.
- Audit logging for sensitive administrator actions.
- No public registration endpoint.
- No public user-login endpoint.

The final authentication approach must be selected before implementing the security layer. If cookie-based sessions are selected, configure secure, HttpOnly and SameSite cookie attributes and CSRF protection. If token-based authentication is selected, define token expiry, storage and revocation requirements.

---

## 14. Image and Media Management

Images and other media will be stored in Amazon S3.

### Expected media types

- Event posters.
- Attraction images.
- Temple and religious-place images.
- Kumbh location images.
- Visitor guide images.
- Website banners.
- Public information graphics.

### Media rules

- Store image files in S3.
- Store metadata and object keys in MySQL.
- Use unique object keys.
- Validate actual file content, MIME type, extension and size.
- Restrict upload permissions to authorized administrators.
- Do not expose private documents through public media URLs.
- Use CloudFront for public media delivery where appropriate.
- Keep cloud credentials outside the source code.

---

## 15. Google Maps Integration

Google Maps Platform will be used for location and directions functionality.

Expected functionality:

- Interactive maps.
- Location markers.
- Category-based filters.
- Location details.
- Directions through Google Maps.
- Links between map markers and website detail pages.

### Configuration requirements

- Create a Google Cloud project.
- Enable only the required Maps APIs.
- Configure billing and review the applicable pricing.
- Restrict browser keys by HTTP referrer.
- Restrict keys to the required APIs.
- Use separate credentials for browser and server-side integrations when required.
- Never commit unrestricted API keys.

---

## 16. Security Standards

Security must be considered throughout development rather than added at the end.

### Application security

- Spring Security for administrator access.
- Server-side authorization.
- Input validation.
- Safe error handling.
- Secure password storage.
- Rate limiting.
- Explicit CORS configuration.
- Appropriate CSRF protection.
- Protection against unauthorized file uploads.
- Safe public DTOs.
- Audit logging.

### Database security

- Use separate development and production databases.
- Avoid hardcoded credentials.
- Restrict database network access.
- Use least-privilege database accounts.
- Maintain database backups.
- Use secure database connections in production.

### Cloud security

- Use IAM roles and least-privilege permissions.
- Store credentials in AWS Secrets Manager.
- Use KMS-backed encryption where appropriate.
- Keep private storage private.
- Use HTTPS.
- Configure security groups carefully.
- Monitor access and application logs.

### Repository security

Never commit:

- Database passwords.
- AWS access keys.
- Private API keys.
- JWT/session secrets.
- Private certificates.
- Production configuration files containing secrets.
- Private documents or credentials.

---

## 17. Testing Strategy

Testing will be performed at different application layers.

### Backend testing

- JUnit 5.
- Mockito.
- Spring Boot integration tests.
- Repository tests.
- Security tests.
- API validation tests.
- Testcontainers for database integration tests.

### Frontend testing

- Component tests where appropriate.
- Route testing.
- Form validation testing.
- API integration testing.
- Responsive layout testing.
- Browser testing using Playwright.

### Manual testing

Postman will be used for API verification.

### Important test cases

- Public visitors can access published content without login.
- Public visitors cannot access protected admin APIs.
- Admin login works correctly.
- Unauthorized users cannot modify content.
- Authorized administrators can manage permitted modules.
- Draft content is not exposed through public APIs.
- Published content is visible.
- Invalid file uploads are rejected.
- Pagination and filtering work correctly.
- Google Maps integration behaves correctly.
- Website is usable on mobile and desktop.

---

## 18. Deployment Architecture

### Proposed production architecture

```text
                   Website Visitors
                          |
                          v
                   Route 53 / DNS
                          |
                          v
                     CloudFront
                          |
                          v
                 React Static Frontend
                          |
                          v
                 Application Load Balancer
                          |
                          v
                   AWS ECS Fargate
                          |
                          v
                  Spring Boot Backend
                          |
                          v
                     AWS RDS MySQL

                 Additional Services

             S3 --------------> Media Storage
             Secrets Manager -> Application Secrets
             ECR -------------> Docker Images
             CloudWatch ------> Monitoring and Logs
             KMS -------------> Encryption
             WAF -------------> Web Protection
```

### Deployment stages

1. Configure AWS account and IAM permissions.
2. Create ECR repository.
3. Create RDS MySQL database.
4. Configure S3 media bucket.
5. Configure Secrets Manager.
6. Build frontend production assets.
7. Build backend Docker image.
8. Push image to ECR.
9. Deploy backend using ECS Fargate.
10. Configure ALB.
11. Configure CloudFront.
12. Configure domain and HTTPS.
13. Configure logging and monitoring.
14. Execute production smoke tests.

Cloud deployment is subject to budget, service availability, and account configuration.

---

## 19. Environment Management

The application should support separate environments.

| Environment | Purpose |
|---|---|
| Local | Developer machine |
| Development | Shared development testing |
| Staging | Pre-production verification |
| Production | Public website |

Configuration and credentials must be separated between environments.

Never use production credentials in local development.

---

## 20. Development Workflow

Recommended development sequence:

1. Finalize requirements and module scope.
2. Finalize system architecture.
3. Design the database ER diagram.
4. Define entities and relationships.
5. Finalize API contracts.
6. Initialize the Spring Boot backend.
7. Configure MySQL and Flyway.
8. Implement administrator authentication and authorization.
9. Initialize React frontend.
10. Implement public layouts and navigation.
11. Implement public content modules.
12. Integrate Google Maps.
13. Implement administrator dashboard.
14. Implement CRUD operations.
15. Integrate S3 media management.
16. Implement testing.
17. Configure Docker and AWS infrastructure.
18. Deploy staging.
19. Perform security and functional verification.
20. Deploy production.

Do not start every module simultaneously. Complete and verify each vertical slice before expanding the next one.

---

## 21. Coding Standards

### Java and Spring Boot

- Follow standard Java naming conventions.
- Use constructor injection.
- Keep controllers thin.
- Put business logic in service classes.
- Use repositories for persistence.
- Use DTOs for external API communication.
- Use centralized exception handling.
- Validate request data.
- Avoid unnecessary business logic in entities.
- Use transactions appropriately.

### React and TypeScript

- Use functional components and hooks.
- Prefer TypeScript types and interfaces.
- Keep components focused.
- Separate API calls from UI components.
- Use reusable UI components.
- Use TanStack Query for server-state management.
- Avoid unnecessary duplicated state.
- Keep public and admin layouts separate.
- Handle loading, empty, success and error states.

### Git workflow

Use descriptive commit messages.

Examples:

```text
feat: add events listing API
feat: implement admin login
feat: add nearby attractions page
fix: correct event filtering
security: restrict admin content APIs
docs: update database setup guide
```

Use feature branches and review changes before merging into the main branch.

---

## 22. Data Accuracy and Content Verification

The portal is an information platform. Incorrect public information can negatively affect visitors.

Therefore:

- Use official sources wherever available.
- Verify important event dates.
- Verify public-service addresses and contact information.
- Record the source of important directory information.
- Maintain a last-verified date.
- Avoid presenting unconfirmed information as official.
- Clearly distinguish announcements from verified official instructions.
- Review outdated records regularly.
- Remove or update inaccurate information promptly.

Police, medical, transportation and accommodation listings should be checked before publication.

---

## 23. Performance and Scalability

Initial development should prioritize correctness, security and maintainability.

Expected practices:

- Database indexes for frequently queried fields.
- Pagination for large listings.
- Optimized image sizes and formats.
- Lazy loading where appropriate.
- Frontend code splitting.
- Efficient API response payloads.
- Caching of suitable public content.
- CloudFront media delivery.
- Database connection pooling.
- Centralized logging and monitoring.

Redis, Kafka and microservices are not required initially. Introduce additional infrastructure only when actual performance or business requirements justify it.

---

## 24. Project Milestones

### Phase 1 — Foundation

- Requirements.
- Architecture.
- Database design.
- Frontend and backend initialization.
- Environment configuration.

### Phase 2 — Backend

- Database migrations.
- Administrator security.
- Core entities.
- Repositories and services.
- Public APIs.
- Admin APIs.

### Phase 3 — Frontend

- Public website layout.
- Homepage.
- Events.
- Kumbh Places.
- Nearby Attractions.
- Directories.
- Visitor Guide.
- Maps.

### Phase 4 — Admin Dashboard

- Admin login.
- Dashboard.
- Content management.
- CRUD operations.
- Media upload.
- Publish/unpublish functionality.

### Phase 5 — Quality Assurance

- Functional testing.
- Security testing.
- API testing.
- Responsive testing.
- Data verification.
- Performance checks.

### Phase 6 — Deployment

- Docker.
- AWS infrastructure.
- Database deployment.
- Backend deployment.
- Frontend deployment.
- Domain and HTTPS.
- Monitoring.
- Production verification.

---

## 25. Current Project Status

**Project:** Kumbhmela-Nashik

**Current stage:** Initial repository structure and project documentation.

| Area | Status |
|---|---|
| Product scope | Defined as information and tourism portal |
| Technology stack | Selected as baseline |
| Architecture | Modular monolith planned |
| Folder structure | Initial scaffold prepared |
| README | Project documentation |
| Database ERD | Pending |
| Database migrations | Pending |
| Backend implementation | Pending |
| Frontend implementation | Pending |
| Admin authentication | Pending |
| Public website modules | Pending |
| Google Maps integration | Pending |
| AWS configuration | Pending |
| Testing | Pending |
| Deployment | Pending |

A planned feature must not be described as implemented until it has been developed and tested.

---

## 26. Key Development Rules for Future Contributors

1. The official project name is **Kumbhmela-Nashik**.
2. The product is a public information and tourism portal.
3. Public visitors do not need accounts.
4. Only administrators authenticate.
5. Do not add public registration or user-login functionality.
6. Do not add SOS or emergency-dispatch functionality.
7. Police and medical information is directory-based and informational.
8. Keep Kumbh Places and Nearby Attractions as separate modules.
9. Use React + TypeScript for the frontend.
10. Use Java 21 + Spring Boot for the backend.
11. Use MySQL with Flyway migrations.
12. Do not modify applied Flyway migrations.
13. Use `ddl-auto=validate`.
14. Keep private keys and credentials out of the repository and frontend.
15. Use S3 for image storage.
16. Protect all administrator endpoints on the backend.
17. Use verified information for public-service listings.
18. Maintain a modular monolith initially.
19. Preserve existing working functionality when making changes.
20. Test every completed module before moving to the next major module.

---

## 27. Final Project Objective

The final objective is to deliver a professional, secure, responsive and maintainable digital portal that acts as a centralized information resource for the Nashik–Trimbakeshwar Kumbh Mela.

Kumbhmela-Nashik should make it easier for visitors to discover important places, understand events, plan travel, find public facilities, explore nearby attractions, and access reliable visitor information through one organized platform.

**Project Name:** Kumbhmela-Nashik

**Architecture:** React Frontend + Spring Boot Backend + MySQL Database

**Database Management:** Flyway

**Cloud Infrastructure:** AWS

**Maps:** Google Maps Platform

**Application Type:** Public Information and Tourism Portal with Administrator Content Management