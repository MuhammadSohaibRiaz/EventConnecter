# EventConnect 🎉

A full-stack Event Registration and Volunteer Management application built with Next.js and Supabase. Perfect for DevOps pipeline deployment demonstrations.

## 🚀 Features

- **Event Management**: Create, read, update, and delete events
- **Volunteer Directory**: Manage volunteer profiles and availability
- **Real-time Database**: PostgreSQL via Supabase
- **Modern UI/UX**: Clean, responsive interface
- **Docker Ready**: Containerized for easy deployment
- **Cloud Compatible**: Deployable to Azure Kubernetes Service (AKS)

## 📋 Tech Stack

- **Frontend**: Next.js 14 (React)
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Styling**: Custom CSS
- **Container**: Docker
- **Orchestration**: Kubernetes (AKS)

## 🛠️ Prerequisites

- Node.js 18+ and npm
- Supabase account ([supabase.com](https://supabase.com))
- Docker (for containerization)
- Azure CLI (for AKS deployment)

---

## 📦 Local Development Setup

### 1. Clone and Install Dependencies

```bash
cd eventconnect
npm install
```

### 2. Setup Supabase Database

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** in your Supabase dashboard
3. Run the SQL script from `database/schema.sql` to create tables

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Where to find your credentials:**
- Go to your Supabase project
- Click **Settings** → **API**
- Copy the **Project URL** and **anon public** key

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

### 5. Test the Application

- **Homepage**: Navigate between Events and Volunteers
- **Events Page**: Create, edit, and delete events
- **Volunteers Page**: Register volunteers and manage profiles

---

## 🐳 Docker Setup

### Build Docker Image

```bash
docker build -t eventconnect:latest .
```

### Run with Docker

```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=your-supabase-url \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key \
  eventconnect:latest
```

Or use Docker Compose:

```bash
# Create .env file with your credentials first
docker-compose up -d
```

Access the app at [http://localhost:3000](http://localhost:3000)

### Stop Docker Container

```bash
docker-compose down
```

---

## ☁️ Azure Kubernetes Service (AKS) Deployment

### Prerequisites

- Azure CLI installed
- kubectl installed
- Azure subscription
- Docker Hub account (or Azure Container Registry)

### Step 1: Push Image to Docker Hub

```bash
# Login to Docker Hub
docker login

# Tag the image
docker tag eventconnect:latest yourusername/eventconnect:latest

# Push to Docker Hub
docker push yourusername/eventconnect:latest
```

### Step 2: Create AKS Cluster

```bash
# Login to Azure
az login

# Create resource group
az group create --name eventconnect-rg --location eastus

# Create AKS cluster
az aks create \
  --resource-group eventconnect-rg \
  --name eventconnect-cluster \
  --node-count 2 \
  --enable-addons monitoring \
  --generate-ssh-keys

# Get credentials
az aks get-credentials --resource-group eventconnect-rg --name eventconnect-cluster
```

### Step 3: Create Kubernetes Secret for Environment Variables

```bash
kubectl create secret generic eventconnect-secrets \
  --from-literal=NEXT_PUBLIC_SUPABASE_URL=your-supabase-url \
  --from-literal=NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Step 4: Create Kubernetes Deployment and Service

Create `k8s/deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: eventconnect-deployment
spec:
  replicas: 2
  selector:
    matchLabels:
      app: eventconnect
  template:
    metadata:
      labels:
        app: eventconnect
    spec:
      containers:
      - name: eventconnect
        image: yourusername/eventconnect:latest
        ports:
        - containerPort: 3000
        env:
        - name: NEXT_PUBLIC_SUPABASE_URL
          valueFrom:
            secretKeyRef:
              name: eventconnect-secrets
              key: NEXT_PUBLIC_SUPABASE_URL
        - name: NEXT_PUBLIC_SUPABASE_ANON_KEY
          valueFrom:
            secretKeyRef:
              name: eventconnect-secrets
              key: NEXT_PUBLIC_SUPABASE_ANON_KEY
---
apiVersion: v1
kind: Service
metadata:
  name: eventconnect-service
spec:
  type: LoadBalancer
  selector:
    app: eventconnect
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
```

### Step 5: Deploy to AKS

```bash
# Apply deployment
kubectl apply -f k8s/deployment.yaml

# Check deployment status
kubectl get deployments
kubectl get pods
kubectl get services

# Get external IP (may take a few minutes)
kubectl get service eventconnect-service
```

### Step 6: Access the Application

Once the external IP is assigned, visit:

```
http://<EXTERNAL-IP>
```

### Useful Kubernetes Commands

```bash
# View logs
kubectl logs -l app=eventconnect

# Scale deployment
kubectl scale deployment eventconnect-deployment --replicas=3

# Update deployment (after pushing new image)
kubectl rollout restart deployment eventconnect-deployment

# Delete deployment
kubectl delete -f k8s/deployment.yaml

# Delete AKS cluster
az aks delete --resource-group eventconnect-rg --name eventconnect-cluster --yes --no-wait
```

---

## 📁 Project Structure

```
eventconnect/
├── app/
│   ├── api/
│   │   ├── events/          # Events CRUD API routes
│   │   └── volunteers/      # Volunteers CRUD API routes
│   ├── events/              # Events page
│   ├── volunteers/          # Volunteers page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/
│   └── Navigation.tsx       # Navigation component
├── database/
│   └── schema.sql           # Database schema
├── lib/
│   └── supabase.ts          # Supabase client
├── k8s/
│   └── deployment.yaml      # Kubernetes manifests (create this)
├── .dockerignore
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── next.config.js
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🔄 CI/CD Pipeline (GitHub Actions Example)

Create `.github/workflows/deploy.yml`:

```yaml
name: Build and Deploy to AKS

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Login to Docker Hub
      uses: docker/login-action@v2
      with:
        username: ${{ secrets.DOCKER_USERNAME }}
        password: ${{ secrets.DOCKER_PASSWORD }}
    
    - name: Build and push Docker image
      run: |
        docker build -t yourusername/eventconnect:${{ github.sha }} .
        docker push yourusername/eventconnect:${{ github.sha }}
    
    - name: Azure Login
      uses: azure/login@v1
      with:
        creds: ${{ secrets.AZURE_CREDENTIALS }}
    
    - name: Set AKS context
      uses: azure/aks-set-context@v3
      with:
        resource-group: eventconnect-rg
        cluster-name: eventconnect-cluster
    
    - name: Deploy to AKS
      run: |
        kubectl set image deployment/eventconnect-deployment \
          eventconnect=yourusername/eventconnect:${{ github.sha }}
```

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Homepage loads successfully
- [ ] Navigation works between pages
- [ ] Create new event
- [ ] Edit existing event
- [ ] Delete event
- [ ] Register new volunteer
- [ ] Update volunteer profile
- [ ] Delete volunteer
- [ ] Form validation works
- [ ] Error messages display correctly

### API Endpoints

- `GET /api/events` - List all events
- `POST /api/events` - Create event
- `GET /api/events/:id` - Get single event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `GET /api/volunteers` - List all volunteers
- `POST /api/volunteers` - Create volunteer
- `GET /api/volunteers/:id` - Get single volunteer
- `PUT /api/volunteers/:id` - Update volunteer
- `DELETE /api/volunteers/:id` - Delete volunteer

---

## 🐛 Troubleshooting

### Issue: "Failed to fetch events/volunteers"

- Check `.env` file has correct Supabase credentials
- Verify Supabase tables exist (run `schema.sql`)
- Check Supabase Row Level Security policies are configured

### Issue: Docker build fails

- Ensure you have sufficient disk space
- Try `docker system prune` to clean up
- Check `package-lock.json` exists

### Issue: Kubernetes pod not starting

```bash
# Check pod logs
kubectl describe pod <pod-name>
kubectl logs <pod-name>

# Verify secrets
kubectl get secrets
```

---

## 📝 License

This project is created for educational purposes as a DevOps lab demonstration.

---

## 👨‍💻 Author

Created for DevOps Pipeline Deployment Lab Exam

---

## 🙏 Acknowledgments

- Next.js Documentation
- Supabase Documentation
- Azure Kubernetes Service Documentation
- Docker Documentation

---

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review Supabase logs
3. Check Docker/Kubernetes logs
4. Verify environment variables

---

**Happy Deploying! 🚀**
