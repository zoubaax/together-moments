# Together — Digital Photo Booth

> Little moments. Forever memories.

**Together** is a digital photo booth platform designed to help couples, friends and individuals capture memorable moments through an interactive photography experience.

Users can take pictures together using one device or connect remotely using separate devices. Together transforms these pictures into beautiful, customizable photo strips with vintage-inspired templates, creative filters and pose suggestions.

---

## 1. Project Overview

### Vision

Bring the nostalgic experience of a traditional photo booth into the digital world.

Together makes capturing memories simple, creative and enjoyable, whether people are physically together or miles apart.

### Main Objectives

- Provide an interactive digital photo booth experience.
- Support both local and remote photo sessions.
- Generate customizable photo strips.
- Offer creative filters and photography templates.
- Make sharing memories simple and accessible.
- Provide a responsive experience across desktop, tablet and mobile devices.

### Target Audience

| Audience | Use Case |
|---|---|
| Couples | Romantic photo sessions |
| Friends | Fun pictures and shared memories |
| Long-distance couples | Remote synchronized photography |
| Individuals | Creative self-portraits |

---

## 2. Core Experiences

Together provides two primary photography experiences.

### A. Same Room Mode

A traditional photo booth experience using one device and one camera.

**Workflow:**

1. Select Same Room Mode.
2. Grant camera permissions.
3. Position yourself and your friends in front of the camera.
4. Choose a photo strip template and filter.
5. Receive creative pose suggestions.
6. Start the countdown.
7. Automatically capture a sequence of photos.
8. Preview and customize the photo strip.
9. Download or share the final result.

**Features:**
- Camera preview.
- Countdown animation.
- Automatic photo capture.
- Individual photo retakes.
- Multiple photo layouts.
- Live filter previews.
- Photo strip generation.

### B. Remote Together Mode

An experience that allows two or more people to take pictures together from different devices.

**Workflow:**

1. User A creates a private session.
2. Together generates an invitation link or room code.
3. User B joins the session.
4. Participants grant camera permissions.
5. Participants select their filters and prepare their cameras.
6. The host starts the synchronized countdown.
7. Each browser captures its own photo.
8. Photos are uploaded to Supabase Storage.
9. Together generates a shared photo composition.
10. Participants preview and download the result.

**Features:**
- Private room creation.
- Invitation links and room codes.
- Participant presence.
- Camera readiness indicators.
- Synchronized countdown.
- Independent photo capture.
- Shared photo strip generation.
- Session status management.

**Important:** Remote mode initially focuses on synchronized photography, not live video calling. Supabase Realtime coordinates the session events.

---

## 3. Technology Stack

### Frontend

| Technology | Responsibility |
|---|---|
| React | UI development |
| Vite | Development environment and bundling |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| React Router | Client-side navigation |
| Zustand | Client-side state management |
| Axios | Communication with Express API |
| WebRTC APIs | Browser camera access |
| Canvas API | Photo processing and composition |

### Backend

| Technology | Responsibility |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API and business logic |
| TypeScript | Backend type safety |
| Clerk | Authentication and identity |
| Supabase | Backend infrastructure |
| PostgreSQL | Relational database |
| Supabase Realtime | Session synchronization |
| Supabase Storage | Image and photo strip storage |
| Supabase Edge Functions | Optional specialized server-side operations |

### Infrastructure

| Technology | Responsibility |
|---|---|
| GitHub | Source code management |
| GitHub Actions | CI/CD |
| Vercel | Frontend deployment |
| Render | Express backend deployment |
| Supabase Cloud | Database and storage infrastructure |

---

## 4. System Architecture

Together follows a modular full-stack architecture.

```text
                    USERS
                      |
                      v
             REACT APPLICATION
              React + Tailwind
                      |
          +-----------+-----------+
          |                       |
          v                       v
     CAMERA ENGINE          PHOTO ENGINE
     getUserMedia()          Canvas API
     Capture Manager        Filters
     Countdown              Templates
                            Photo Export
          |                       |
          +-----------+-----------+
                      |
                      v
               EXPRESS BACKEND
                 REST API
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
        CLERK      SUPABASE    BUSINESS
        AUTH       CLIENT      LOGIC
          |           |
          |     +-----+------+
          |     |     |      |
          |     v     v      v
          |   POSTGRESQL STORAGE REALTIME
          |     |     |      |
          +-----+-----+------+
                      |
                      v
                APPLICATION
```

### Architecture Responsibilities

**React Frontend**
- Handles user interactions.
- Manages camera access.
- Captures photographs.
- Applies local visual effects.
- Generates photo strips.
- Displays session information.

**Express Backend**
- Validates authenticated requests.
- Manages photo booth sessions.
- Handles room creation and joining.
- Enforces business rules.
- Validates participant permissions.
- Coordinates session lifecycle.
- Generates secure upload authorization where needed.
- Manages photo strip metadata.

**Clerk**
- User authentication.
- User registration and login.
- Session management.
- Identity verification.
- User profile integration.

**Supabase**
- PostgreSQL database.
- Photo storage.
- Realtime session events.
- Persistent application data.

### Authentication Flow

Clerk is the single authentication provider.

1. A user authenticates through Clerk.
2. Clerk issues an authentication token.
3. The React application sends the token to Express.
4. Express verifies the token using Clerk's backend SDK.
5. Express extracts the authenticated user identity.
6. The backend authorizes the requested operation.
7. The backend accesses Supabase when required.

Never trust a user ID supplied directly by the frontend.

For direct browser access to Supabase Realtime or Storage, establish a secure Clerk-to-Supabase JWT integration and enforce corresponding RLS policies. Otherwise, route those operations through Express.

---

## 5. Application Architecture

### Frontend Structure

```text
frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   │
│   ├── features/
│   │   ├── camera/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── types/
│   │   │
│   │   ├── sessions/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   └── services/
│   │   │
│   │   ├── photo-editor/
│   │   │   ├── components/
│   │   │   ├── engines/
│   │   │   ├── filters/
│   │   │   └── templates/
│   │   │
│   │   └── poses/
│   │       ├── components/
│   │       └── data/
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── BoothPage.tsx
│   │   ├── RoomPage.tsx
│   │   ├── EditorPage.tsx
│   │   └── GalleryPage.tsx
│   │
│   ├── hooks/
│   ├── services/
│   │   ├── api.ts
│   │   └── auth.ts
│   │
│   ├── store/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
│
├── .env.example
├── package.json
└── vite.config.ts
```

### Backend Structure

```text
backend/
│
├── src/
│   ├── config/
│   │   ├── env.ts
│   │   ├── clerk.ts
│   │   └── supabase.ts
│   │
│   ├── middleware/
│   │   ├── authenticate.ts
│   │   ├── errorHandler.ts
│   │   └── validateRequest.ts
│   │
│   ├── modules/
│   │   ├── users/
│   │   │   ├── user.controller.ts
│   │   │   ├── user.service.ts
│   │   │   └── user.routes.ts
│   │   │
│   │   ├── sessions/
│   │   │   ├── session.controller.ts
│   │   │   ├── session.service.ts
│   │   │   └── session.routes.ts
│   │   │
│   │   ├── participants/
│   │   │   ├── participant.controller.ts
│   │   │   ├── participant.service.ts
│   │   │   └── participant.routes.ts
│   │   │
│   │   ├── photos/
│   │   │   ├── photo.controller.ts
│   │   │   ├── photo.service.ts
│   │   │   └── photo.routes.ts
│   │   │
│   │   └── templates/
│   │       ├── template.controller.ts
│   │       ├── template.service.ts
│   │       └── template.routes.ts
│   │
│   ├── routes/
│   │   └── index.ts
│   │
│   ├── utils/
│   ├── types/
│   ├── app.ts
│   └── server.ts
│
├── .env.example
├── package.json
└── tsconfig.json
```

---

## 6. Database Design

The initial database should support users, sessions, participants, photos and generated photo strips.

### Main Entities

**1. Profiles**

Stores application-specific user information associated with Clerk identities.

| Field | Type |
|---|---|
| id | UUID |
| clerk_user_id | TEXT |
| display_name | TEXT |
| avatar_url | TEXT |
| created_at | TIMESTAMPTZ |

**2. Sessions**

Represents a photo booth session.

| Field | Type |
|---|---|
| id | UUID |
| room_code | TEXT |
| host_user_id | UUID |
| mode | TEXT |
| status | TEXT |
| template_id | UUID |
| created_at | TIMESTAMPTZ |
| expires_at | TIMESTAMPTZ |

Modes:
- `same_room`
- `remote`

Statuses:
- `waiting`
- `ready`
- `capturing`
- `processing`
- `completed`
- `expired`
- `cancelled`

**3. Participants**

Stores information about session participants.

| Field | Type |
|---|---|
| id | UUID |
| session_id | UUID |
| clerk_user_id | TEXT |
| display_name | TEXT |
| role | TEXT |
| is_ready | BOOLEAN |
| joined_at | TIMESTAMPTZ |

**4. Photos**

Stores captured image metadata.

| Field | Type |
|---|---|
| id | UUID |
| session_id | UUID |
| participant_id | UUID |
| storage_path | TEXT |
| filter_name | TEXT |
| capture_index | INTEGER |
| captured_at | TIMESTAMPTZ |

**5. Photo Strips**

Stores generated photo strip information.

| Field | Type |
|---|---|
| id | UUID |
| session_id | UUID |
| template_id | UUID |
| storage_path | TEXT |
| caption | TEXT |
| created_at | TIMESTAMPTZ |

**6. Templates**

Stores available photo strip templates.

| Field | Type |
|---|---|
| id | UUID |
| name | TEXT |
| layout | TEXT |
| configuration | JSONB |
| is_active | BOOLEAN |
| created_at | TIMESTAMPTZ |

### Database Relationships

```text
PROFILES
   |
   | 1:N
   v
SESSIONS
   |
   +-------- PARTICIPANTS
   |
   +-------- PHOTOS
   |
   +-------- PHOTO_STRIPS
   |
   +-------- TEMPLATES
```

The session host and participant identities should reference the application's user identity mapping. Clerk IDs are external identifiers, not PostgreSQL UUIDs.

---

## 7. Photo Booth Engine

The photo booth engine is one of the most important parts of Together.

It should operate independently of the backend.

### Camera Manager

Responsibilities:
- Request camera permissions.
- Access the device camera.
- Display live preview.
- Handle camera errors.
- Stop camera tracks when leaving the booth.
- Support camera selection when available.

Technology: Browser MediaDevices API (`getUserMedia`).

### Capture Engine

Responsibilities:
- Manage countdown.
- Capture photographs.
- Handle capture sequences.
- Support individual retakes.
- Associate images with participants and capture indexes.

Technology: HTML Canvas API.

### Filter Engine

Initial filters:

| Filter | Description |
|---|---|
| Original | Natural colors |
| Black & White | Monochrome photography |
| Vintage | Warm retro appearance |
| Warm | Soft warm tones |
| Film Grain | Analog film aesthetic |

Filters should be applied consistently to previews and exported images.

### Photo Strip Renderer

Responsibilities:
- Load captured images.
- Apply the selected template.
- Arrange photos in the correct layout.
- Apply borders and spacing.
- Add optional captions and dates.
- Export the final composition as PNG.

### Template System

Templates should be schema-driven.

Example:

```typescript
interface PhotoTemplate {
  id: string;
  name: string;
  layout: "vertical" | "grid" | "split";
  rows: number;
  columns: number;
  backgroundColor: string;
  borderWidth: number;
  spacing: number;
  showDate: boolean;
  showCaption: boolean;
}
```

Adding new templates should not require changing the core rendering engine.

---

## 8. Filters, Templates and Pose Suggestions

### Initial Photo Templates

1. Classic Strip — Four vertically arranged photos.
2. Couple Split — Two-column composition.
3. Polaroid Memories — Polaroid-inspired borders.
4. Editorial Grid — Minimal photography layout.

### Pose Suggestion Library

The first version uses a predefined collection of suggestions.

Examples:

| Category | Suggestion |
|---|---|
| Romantic | Make a heart with your hands |
| Romantic | Look at each other |
| Funny | Make your funniest face |
| Funny | Pretend you're angry |
| Friends | Point at each other |
| Creative | Close your eyes and smile |

Pose suggestions are displayed before each capture and can be skipped or randomized.

AI-based pose generation is not part of the initial MVP.

---

## 9. Remote Session Synchronization

Remote mode requires coordination between different browsers.

Supabase Realtime will be responsible for session event communication.

### Synchronization Workflow

```text
User A                  Supabase                  User B
  |                         |                        |
  |---- Create Room -------->|                        |
  |                         |<------ Join Room ------|
  |                         |                        |
  |<---- Participant Joined-|---- Room Ready ------>|
  |                         |                        |
  |---- Start Capture ----->|                        |
  |                         |---- Capture Event ---->|
  |                         |                        |
  |<------ Capture At ------|------ Capture At ----->|
  |                         |                        |
  |---- Upload Photo ------>|<----- Upload Photo ----|
  |                         |                        |
  |<------ Photos Ready ----|----- Photos Ready ---->|
  |                         |                        |
  |------ Shared Result ----|---- Shared Result ---->|
```

### Capture Synchronization

Do not depend on receiving a realtime event at the exact capture moment.

Instead:

1. The backend validates that participants are ready.
2. The host requests a capture.
3. A future `captureAt` timestamp is generated.
4. Both browsers receive the timestamp.
5. Each browser runs its own countdown.
6. Both capture locally at the scheduled time.
7. Both images are uploaded.
8. The session advances when required photos are available.

Record capture timestamps and handle delayed or disconnected participants.

Realtime events are used for coordination, not as the permanent source of truth. PostgreSQL stores persistent session state.

---

## 10. API Design

Express provides the application's main REST API.

Base URL:

```text
/api/v1
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users/me` | Get authenticated user profile |
| PATCH | `/users/me` | Update profile |

Authentication is handled by Clerk middleware.

### Sessions

| Method | Endpoint | Description |
|---|---|---|
| POST | `/sessions` | Create photo session |
| GET | `/sessions/:id` | Get session details |
| POST | `/sessions/:id/join` | Join session |
| POST | `/sessions/:id/leave` | Leave session |
| POST | `/sessions/:id/ready` | Set participant readiness |
| POST | `/sessions/:id/start` | Start capture |
| POST | `/sessions/:id/complete` | Complete session |
| DELETE | `/sessions/:id` | Cancel session |

### Photos

| Method | Endpoint | Description |
|---|---|---|
| POST | `/sessions/:id/photos/upload-url` | Request secure upload authorization |
| POST | `/sessions/:id/photos` | Register uploaded photo |
| GET | `/sessions/:id/photos` | Get session photos |
| DELETE | `/photos/:id` | Delete photo |

### Photo Strips

| Method | Endpoint | Description |
|---|---|---|
| POST | `/sessions/:id/strips` | Save generated strip metadata |
| GET | `/strips/:id` | Get photo strip |
| DELETE | `/strips/:id` | Delete photo strip |

### Templates

| Method | Endpoint | Description |
|---|---|---|
| GET | `/templates` | List available templates |
| GET | `/templates/:id` | Get template configuration |

All protected endpoints must validate the Clerk identity and the user's authorization for the requested resource.

The API should use request validation, centralized error handling and rate limiting.

---

## 11. Storage Architecture

Supabase Storage will manage uploaded photographs and generated photo strips.

Suggested bucket organization:

```text
together-storage/
│
├── sessions/
│   └── {session_id}/
│       ├── photos/
│       │   ├── {participant_id}/
│       │   └── ...
│       │
│       └── strips/
│           ├── {strip_id}.png
│           └── ...
│
└── avatars/
    └── {user_id}/
```

Storage recommendations:

- Keep session photos in private buckets.
- Use signed URLs for temporary access.
- Validate file type and file size.
- Ensure users can only access authorized sessions.
- Implement session expiration and deletion.
- Avoid storing unnecessary original images permanently.

The Express backend should control upload authorization. Never expose service-role credentials in the frontend.

---

## 12. Security Considerations

Security is important because Together handles personal photographs.

### Authentication
- Clerk handles identity verification.
- Validate tokens on protected Express routes.
- Never trust frontend-supplied user IDs.

### Authorization
- Verify session membership before accessing photos.
- Restrict room modifications to authorized participants.
- Restrict host-only operations.
- Configure Supabase RLS.
- Protect storage objects.

### API Security
- Validate all incoming requests.
- Apply rate limiting.
- Use secure CORS configuration.
- Validate invitation links and room codes.
- Avoid exposing sensitive information in error messages.

### Privacy
- Keep photo storage private by default.
- Provide photo deletion.
- Implement automatic expiration for temporary sessions.
- Avoid collecting unnecessary personal information.
- Explain camera permissions and photo storage clearly.

---

## 13. Development Roadmap

Estimated development duration: six weeks for the initial MVP.

### Phase 1 — Foundation (Week 1–2)

- [ ] Initialize frontend and backend.
- [ ] Configure TypeScript and Tailwind CSS.
- [ ] Configure Clerk authentication.
- [ ] Configure Supabase.
- [ ] Create the initial database schema.
- [ ] Build the landing page.
- [ ] Implement camera permissions.
- [ ] Implement camera preview.
- [ ] Build the capture engine.
- [ ] Generate the first photo strip.

**Deliverable:** Working Same Room Mode.

### Phase 2 — Creative Experience (Week 3)

- [ ] Implement five filters.
- [ ] Build four photo templates.
- [ ] Implement pose suggestions.
- [ ] Add individual photo retakes.
- [ ] Implement photo strip customization.
- [ ] Implement PNG export.

**Deliverable:** Complete local photo booth experience.

### Phase 3 — Remote Sessions (Week 4–5)

- [ ] Implement room creation.
- [ ] Implement invitation links.
- [ ] Implement room joining.
- [ ] Implement participant management.
- [ ] Configure Supabase Realtime.
- [ ] Implement readiness synchronization.
- [ ] Implement synchronized capture.
- [ ] Upload participant photographs.
- [ ] Generate shared photo strips.

**Deliverable:** Working Remote Together Mode.

### Phase 4 — Testing and Launch (Week 6)

- [ ] Test camera compatibility.
- [ ] Test different screen sizes.
- [ ] Test remote synchronization.
- [ ] Test session expiration.
- [ ] Test security and access control.
- [ ] Optimize image processing.
- [ ] Configure production environments.
- [ ] Deploy frontend and backend.

**Deliverable:** Public MVP launch.

---

## 14. Environment Variables

### Frontend `.env.example`

```env
VITE_API_URL=http://localhost:5000/api/v1

VITE_CLERK_PUBLISHABLE_KEY=

VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Only include frontend Supabase credentials if the browser directly uses Supabase Realtime or Storage.

### Backend `.env.example`

```env
PORT=5000
NODE_ENV=development

FRONTEND_URL=http://localhost:5173

CLERK_SECRET_KEY=
CLERK_PUBLISHABLE_KEY=
CLERK_JWT_ISSUER_DOMAIN=

SUPABASE_URL=
SUPABASE_SECRET_KEY=

DATABASE_URL=
```

Use the appropriate Supabase secret credential for trusted backend operations. Never commit real environment variables to GitHub.

---

## 15. Deployment Architecture

```text
                 GITHUB REPOSITORY
                        |
                        v
                  GITHUB ACTIONS
                        |
              +---------+---------+
              |                   |
              v                   v
          FRONTEND              BACKEND
           VERCEL                RENDER
              |                   |
              v                   v
        React Application     Express API
                                  |
                                  v
                              SUPABASE
                       +----------+----------+
                       |          |          |
                       v          v          v
                    DATABASE   STORAGE    REALTIME
```

Suggested deployment configuration:

- Frontend: Vercel.
- Backend: Render.
- Database: Supabase PostgreSQL.
- Authentication: Clerk Cloud.
- Storage: Supabase Storage.
- Realtime: Supabase Realtime.
- Source control: GitHub.

Configure production environment variables separately from local development.

---

## 16. MVP Scope and Future Development

### Included in MVP

- Same Room Mode.
- Remote Together Mode.
- Clerk authentication.
- Express REST API.
- Supabase PostgreSQL.
- Supabase Storage.
- Supabase Realtime.
- Camera capture.
- Five photo filters.
- Four photo strip templates.
- Pose suggestions.
- Photo retakes.
- PNG downloads.

### Future Features

- Personal photo gallery.
- Saved memories.
- More photography templates.
- More advanced image filters.
- QR code sharing.
- AI-powered pose suggestions.
- AI photo enhancement.
- Premium templates.
- Mobile application.
- Physical photo booth kiosk integration.

---

## 17. Success Metrics

The initial product should focus on engagement and successful photo creation.

| Metric | Purpose |
|---|---|
| Sessions created | Product adoption |
| Completed sessions | Experience reliability |
| Photo strips generated | Core feature usage |
| Download rate | User satisfaction |
| Remote session completion | Remote functionality |
| Repeat sessions | Retention |

The primary success metric is the number of successfully generated photo strips per completed session.

---

## 18. Product Philosophy

Together is not just another photo editor.

It is an experience built around people, relationships and memories.

The interface should remain simple. The photography experience should feel natural. The final photo strip should feel like something worth keeping.

**Together — Little moments. Forever memories.**

---

*Project status: Product definition and initial architecture established. Implementation pending.*