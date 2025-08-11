#!/bin/bash

echo "==============================================="
echo "   Durrah Clinic Desktop App - Installation"
echo "==============================================="
echo

# Check if Node.js is installed
echo "[1/5] Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo
    echo "Please install Node.js:"
    echo "  - Ubuntu/Debian: sudo apt install nodejs npm"
    echo "  - CentOS/RHEL: sudo yum install nodejs npm"
    echo "  - macOS: brew install node"
    echo "  - Or download from: https://nodejs.org"
    echo
    exit 1
else
    echo "✅ Node.js is installed"
    node --version
fi

echo
echo "[2/5] Checking npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not available!"
    exit 1
else
    echo "✅ npm is available"
    npm --version
fi

echo
echo "[3/5] Installing dependencies..."
echo "This may take a few minutes..."
if ! npm install; then
    echo "❌ Installation failed!"
    echo
    echo "Try checking your internet connection or running with sudo."
    exit 1
else
    echo "✅ Dependencies installed successfully"
fi

echo
echo "[4/5] Creating launcher script..."
cat > "durrah-clinic.sh" << 'EOF'
#!/bin/bash
cd "$(dirname "$0")"
npm start
EOF
chmod +x "durrah-clinic.sh"
echo "✅ Launcher created: durrah-clinic.sh"

echo
echo "[5/5] Testing application..."
echo "Starting Durrah Clinic app..."
echo
echo "==============================================="
echo "    Installation Complete! 🎉"
echo "==============================================="
echo
echo "To start the app:"
echo "  - Run: ./durrah-clinic.sh"
echo "  - Or run: npm start"
echo
echo "To build package:"
echo "  - Run: npm run build"
echo

npm start