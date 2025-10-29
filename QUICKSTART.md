# EventConnect - Quick Start Guide 🚀

This is a condensed guide to get EventConnect running quickly. For detailed instructions, see [README.md](README.md).

## 🏃 Quick Local Setup (5 minutes)

### 1. Install Dependencies
```bash
cd eventconnect
npm install
```

### 2. Setup Supabase
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project (choose any region)
3. Wait for database to be ready (~2 minutes)
4. Go to **SQL Editor** and run this:

```sql
-- Copy and paste the entire contents of database/schema.sql
```

### 3. Configure Environment
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your Supabase credentials:
# - Go to Project Settings > API
# - Copy URL and anon key
```

### 4. Run the App
```bash
npm run dev
```

Visit **http://localhost:3000** ✨

---

## 🐳 Quick Docker Setup (3 minutes)

### With Docker Compose (Easiest)
```bash
# 1. Create .env file with Supabase credentials
cp .env.example .env
# Edit .env with your credentials

# 2. Run with Docker Compose
docker-compose up -d

# 3. Access at http://localhost:3000
```

### Or with Docker directly
```bash
# Build
docker build -t eventconnect .

# Run
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=your_url \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key \
  eventconnect
```

---

## ☁️ Quick AKS Deployment

### Prerequisites Check
```bash
# Check installations
node --version   # Should be 18+
docker --version
az --version
kubectl version --client
```

### Deploy to AKS (10 steps)

```bash
# 1. Build and push to Docker Hub
docker build -t eventconnect .
docker tag eventconnect yourusername/eventconnect:latest
docker login
docker push yourusername/eventconnect:latest

# 2. Login to Azure
az login

# 3. Create resource group
az group create --name eventconnect-rg --location eastus

# 4. Create AKS cluster
az aks create \
  --resource-group eventconnect-rg \
  --name eventconnect-cluster \
  --node-count 2 \
  --generate-ssh-keys

# 5. Get cluster credentials
az aks get-credentials --resource-group eventconnect-rg --name eventconnect-cluster

# 6. Create Kubernetes secret
kubectl create secret generic eventconnect-secrets \
  --from-literal=NEXT_PUBLIC_SUPABASE_URL=your_url \
  --from-literal=NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

# 7. Update k8s/deployment.yaml
# Replace 'yourusername' with your Docker Hub username

# 8. Deploy to cluster
kubectl apply -f k8s/deployment.yaml

# 9. Check status
kubectl get pods
kubectl get services

# 10. Get external IP (wait ~2 min)
kubectl get service eventconnect-service
# Access at http://<EXTERNAL-IP>
```

---

## 📋 Essential Commands

### Development
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Start production server
```

### Docker
```bash
docker-compose up -d     # Start in background
docker-compose down      # Stop containers
docker-compose logs -f   # View logs
```

### Kubernetes
```bash
kubectl get pods                              # Check pods
kubectl get services                          # Check services
kubectl logs -l app=eventconnect             # View logs
kubectl scale deployment eventconnect-deployment --replicas=3  # Scale
kubectl delete -f k8s/deployment.yaml        # Delete deployment
```

### Cleanup
```bash
# Stop local dev
Ctrl+C

# Stop Docker
docker-compose down

# Delete AKS
az aks delete --resource-group eventconnect-rg --name eventconnect-cluster --yes --no-wait
az group delete --name eventconnect-rg --yes --no-wait
```

---

## 🎯 Testing Checklist

After deployment, test these features:

- [ ] Homepage loads
- [ ] Navigate to Events page
- [ ] Create a new event
- [ ] Edit an event
- [ ] Delete an event
- [ ] Navigate to Volunteers page
- [ ] Register a volunteer
- [ ] Edit volunteer profile
- [ ] Delete volunteer

---

## 🆘 Common Issues

**Issue**: "Failed to fetch"
- **Fix**: Check .env file has correct Supabase credentials

**Issue**: Docker build fails
- **Fix**: Run `npm install` first to create package-lock.json

**Issue**: Kubernetes pod not starting
- **Fix**: Run `kubectl describe pod <pod-name>` to see errors

**Issue**: Can't connect to Supabase
- **Fix**: Verify you ran schema.sql and RLS policies are set

---

## 📚 Next Steps

- Set up CI/CD pipeline (see README.md)
- Configure custom domain
- Add monitoring and logging
- Implement authentication
- Add more features!

---

**Need help?** Check [README.md](README.md) for detailed documentation.
