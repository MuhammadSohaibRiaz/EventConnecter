# EventConnect - Project Overview 📊

## Project Summary

**EventConnect** is a full-stack web application designed specifically for DevOps pipeline deployment labs and demonstrations. It combines event registration and volunteer management functionality in a single, cohesive application.

## Purpose

This project serves as a practical demonstration for:
- Full-stack web development with modern technologies
- Database integration and CRUD operations
- Docker containerization
- Kubernetes deployment
- Azure cloud deployment (AKS)
- DevOps CI/CD pipeline implementation

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend Framework** | Next.js 14 | React-based SSR framework |
| **Backend** | Next.js API Routes | RESTful API endpoints |
| **Database** | Supabase (PostgreSQL) | Cloud-hosted relational database |
| **Styling** | Custom CSS | Modern, responsive UI |
| **Containerization** | Docker | Application containerization |
| **Orchestration** | Kubernetes | Container orchestration |
| **Cloud Platform** | Azure (AKS) | Production deployment |

## Features

### 1. Event Management
- ✅ Create new events with details (title, description, date, location, capacity)
- ✅ View all events in a grid layout
- ✅ Edit existing event information
- ✅ Delete events
- ✅ Real-time data synchronization

### 2. Volunteer Management
- ✅ Register volunteers with contact information
- ✅ Track volunteer skills and availability
- ✅ Update volunteer profiles
- ✅ Remove volunteers from the system
- ✅ Availability status indicators

### 3. User Experience
- ✅ Responsive navigation system
- ✅ Clean, modern UI design
- ✅ Form validation
- ✅ Success/error messaging
- ✅ Loading states
- ✅ Confirmation dialogs for destructive actions

## Architecture

### Application Architecture
```
┌─────────────────────────────────────────┐
│           Next.js Frontend              │
│  (React Components + Client Logic)      │
└──────────────┬──────────────────────────┘
               │
               │ HTTP Requests
               │
┌──────────────▼──────────────────────────┐
│       Next.js API Routes                │
│  (Server-side Business Logic)           │
└──────────────┬──────────────────────────┘
               │
               │ Supabase Client
               │
┌──────────────▼──────────────────────────┐
│          Supabase Database              │
│     (PostgreSQL + Auth + Storage)       │
└─────────────────────────────────────────┘
```

### Deployment Architecture
```
┌─────────────────────────────────────────┐
│          Developer Machine              │
│     (Local Development & Build)         │
└──────────────┬──────────────────────────┘
               │
               │ docker build & push
               │
┌──────────────▼──────────────────────────┐
│          Docker Hub Registry            │
│       (Container Image Storage)         │
└──────────────┬──────────────────────────┘
               │
               │ kubectl apply
               │
┌──────────────▼──────────────────────────┐
│    Azure Kubernetes Service (AKS)       │
│  ┌─────────────────────────────────┐   │
│  │  Pod 1: eventconnect            │   │
│  │  Pod 2: eventconnect            │   │
│  └─────────────────────────────────┘   │
│            LoadBalancer                 │
└─────────────────────────────────────────┘
               │
               │ Public Internet
               │
        End Users (Browsers)
```

## File Structure

```
eventconnect/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── events/           # Events endpoints
│   │   │   ├── route.ts      # GET (all), POST
│   │   │   └── [id]/route.ts # GET, PUT, DELETE (single)
│   │   └── volunteers/       # Volunteers endpoints
│   │       ├── route.ts      # GET (all), POST
│   │       └── [id]/route.ts # GET, PUT, DELETE (single)
│   ├── events/               # Events page
│   │   └── page.tsx
│   ├── volunteers/           # Volunteers page
│   │   └── page.tsx
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Homepage
├── components/               # Reusable components
│   └── Navigation.tsx        # Navigation bar
├── database/                 # Database files
│   └── schema.sql            # Database schema & seed data
├── k8s/                      # Kubernetes manifests
│   └── deployment.yaml       # Deployment & Service config
├── lib/                      # Utilities
│   └── supabase.ts           # Supabase client & types
├── .dockerignore             # Docker ignore rules
├── .env.example              # Environment variables template
├── .eslintrc.json            # ESLint configuration
├── .gitignore                # Git ignore rules
├── docker-compose.yml        # Docker Compose config
├── Dockerfile                # Multi-stage Docker build
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies & scripts
├── PROJECT_OVERVIEW.md       # This file
├── QUICKSTART.md             # Quick start guide
├── README.md                 # Comprehensive documentation
└── tsconfig.json             # TypeScript configuration
```

## API Endpoints

### Events API
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | Get all events |
| POST | `/api/events` | Create new event |
| GET | `/api/events/:id` | Get single event |
| PUT | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |

### Volunteers API
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/volunteers` | Get all volunteers |
| POST | `/api/volunteers` | Register volunteer |
| GET | `/api/volunteers/:id` | Get single volunteer |
| PUT | `/api/volunteers/:id` | Update volunteer |
| DELETE | `/api/volunteers/:id` | Remove volunteer |

## Database Schema

### Events Table
```sql
id               BIGSERIAL PRIMARY KEY
title            VARCHAR(255) NOT NULL
description      TEXT NOT NULL
date             TIMESTAMP NOT NULL
location         VARCHAR(255) NOT NULL
max_participants INTEGER NOT NULL
created_at       TIMESTAMP WITH TIME ZONE
```

### Volunteers Table
```sql
id         BIGSERIAL PRIMARY KEY
name       VARCHAR(255) NOT NULL
email      VARCHAR(255) NOT NULL UNIQUE
phone      VARCHAR(50) NOT NULL
skills     TEXT NOT NULL
available  BOOLEAN DEFAULT true
created_at TIMESTAMP WITH TIME ZONE
```

## Deployment Environments

### 1. Local Development
- **URL**: http://localhost:3000
- **Command**: `npm run dev`
- **Use Case**: Development and testing
- **Hot Reload**: ✅ Enabled

### 2. Docker (Local)
- **URL**: http://localhost:3000
- **Command**: `docker-compose up`
- **Use Case**: Testing containerization
- **Production Mode**: ✅ Yes

### 3. Azure Kubernetes Service
- **URL**: http://\<EXTERNAL-IP\>
- **Command**: `kubectl apply -f k8s/deployment.yaml`
- **Use Case**: Production deployment
- **Scalable**: ✅ Yes (2+ replicas)

## Development Workflow

1. **Local Development**
   - Make changes to code
   - Test with `npm run dev`
   - Verify functionality

2. **Docker Testing**
   - Build Docker image
   - Run container locally
   - Verify production build

3. **Cloud Deployment**
   - Push image to registry
   - Deploy to AKS
   - Monitor and scale

## Security Considerations

- ✅ Environment variables for sensitive data
- ✅ Row Level Security (RLS) policies in Supabase
- ✅ Non-root Docker user
- ✅ Kubernetes secrets for credentials
- ✅ Input validation on forms
- ✅ HTTPS recommended for production

## Performance Optimizations

- ✅ Multi-stage Docker build (smaller image size)
- ✅ Next.js standalone output
- ✅ Static CSS (no runtime overhead)
- ✅ Kubernetes resource limits
- ✅ Health checks and readiness probes
- ✅ LoadBalancer for traffic distribution

## Future Enhancements

- [ ] User authentication (Supabase Auth)
- [ ] Event registration system (linking users to events)
- [ ] Email notifications
- [ ] Advanced search and filtering
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Automated testing (Jest, Cypress)
- [ ] CI/CD pipeline (GitHub Actions)

## Learning Outcomes

Students will learn:
- Full-stack application development
- RESTful API design
- Database operations (CRUD)
- Docker containerization best practices
- Kubernetes deployment strategies
- Cloud infrastructure management
- DevOps pipeline implementation

## Success Metrics

A successful deployment includes:
- ✅ Application accessible via public URL
- ✅ All CRUD operations functional
- ✅ Database persistence working
- ✅ No console errors
- ✅ Responsive UI on mobile/desktop
- ✅ Multiple pods running (2+)
- ✅ LoadBalancer distributing traffic

## Troubleshooting Resources

- **README.md**: Detailed setup instructions
- **QUICKSTART.md**: Fast-track setup guide
- **database/schema.sql**: Database setup reference
- **k8s/deployment.yaml**: Kubernetes configuration
- **Logs**: `kubectl logs -l app=eventconnect`

## Project Maintenance

- **Dependencies**: Update regularly via `npm update`
- **Security**: Monitor for vulnerabilities with `npm audit`
- **Backups**: Export Supabase data periodically
- **Monitoring**: Use Azure Monitor for AKS
- **Costs**: Monitor Azure spending in portal

## Conclusion

EventConnect is a complete, production-ready application designed to teach modern DevOps practices. It demonstrates the entire development lifecycle from local development to cloud deployment, making it an ideal educational tool for DevOps courses and certification labs.

---

**Last Updated**: 2025-10-29  
**Version**: 1.0.0  
**Suitable For**: DevOps Mid-Exam, Lab Demonstrations, Portfolio Projects
