# OLTC Automated Test Tool - One-Click Startup Script

echo "========================================="
echo "  INITIATING OLTC TEST TOOL PROTOCOL"
echo "========================================="

# 1. Clear Port 8080 (Safety First)
echo "Step 1: Clearing stagnant backend processes..."
$port8080 = Get-NetTCPConnection -LocalPort 8080 -ErrorAction SilentlyContinue
if ($port8080) {
    echo "Found process on 8080. Terminating..."
    Stop-Process -Id $port8080.OwningProcess -Force
}

# 2. Start Frontend
echo "Step 2: Launching Industrial Frontend..."
cd frontend
start powershell { npm run dev }
cd ..

# 3. Start Backend
echo "Step 3: Booting Spring Boot Backend..."
cd backend
.\mvnw.cmd spring-boot:run

# Note: The app will be live at http://localhost:5173
