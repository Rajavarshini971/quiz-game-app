# 🚀 Server Setup Guide for Quiz Master

## 📋 Quick Start Options

### **Option 1: Python HTTP Server (Recommended)**

#### **Python 3.x:**
```bash
# Navigate to your quiz app folder
cd "path/to/your/quiz-app"

# Start server
python -m http.server 8000

# Open in browser
http://localhost:8000
```

#### **Python 2.x:**
```bash
python -m SimpleHTTPServer 8000
```

### **Option 2: Node.js Server**

#### **Install Node.js first:**
1. Download from: https://nodejs.org/
2. Install globally

#### **Create package.json:**
```json
{
  "name": "quiz-master",
  "version": "1.0.0",
  "description": "Interactive Quiz Game",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "npx http-server -p 8000 -o"
  },
  "dependencies": {
    "http-server": "^14.1.1"
  }
}
```

#### **Run with http-server:**
```bash
# Install http-server globally
npm install -g http-server

# Start server
http-server -p 8000 -o

# Or use npx
npx http-server -p 8000 -o
```

### **Option 3: PHP Server**

#### **PHP Built-in Server:**
```bash
# Navigate to quiz app folder
cd "path/to/your/quiz-app"

# Start PHP server
php -S localhost:8000

# Open in browser
http://localhost:8000
```

### **Option 4: Live Server (VS Code Extension)**

#### **Install Live Server:**
1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "Live Server"
4. Install the extension by Ritwick Dey

#### **Run with Live Server:**
1. Right-click on `index.html`
2. Select "Open with Live Server"
3. Automatically opens in browser

### **Option 5: XAMPP/WAMP (Full Web Server)**

#### **Install XAMPP:**
1. Download from: https://www.apachefriends.org/
2. Install and start Apache
3. Copy quiz app to `htdocs` folder
4. Access via: `http://localhost/quiz-app/`

#### **Install WAMP:**
1. Download from: https://www.wampserver.com/
2. Install and start WAMP
3. Copy quiz app to `www` folder
4. Access via: `http://localhost/quiz-app/`

### **Option 6: IIS (Windows Server)**

#### **Enable IIS:**
1. Control Panel → Programs → Turn Windows features on/off
2. Check "Internet Information Services"
3. Copy quiz app to `C:\inetpub\wwwroot\quiz-app\`
4. Access via: `http://localhost/quiz-app/`

### **Option 7: Docker (Containerized)**

#### **Create Dockerfile:**
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### **Run with Docker:**
```bash
# Build image
docker build -t quiz-master .

# Run container
docker run -p 8080:80 quiz-master

# Access via
http://localhost:8080
```

## 🔧 Troubleshooting

### **Port Already in Use:**
```bash
# Find process using port 8000
netstat -ano | findstr :8000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or use different port
python -m http.server 8080
```

### **CORS Issues:**
- Use a proper web server (not file:// protocol)
- Ensure all files are in the same directory
- Check browser console for errors

### **File Permissions:**
```bash
# Windows (Run as Administrator)
icacls . /grant Everyone:F /T

# Linux/Mac
chmod -R 755 .
```

## 📱 Mobile Testing

### **Access from Mobile Device:**
1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. Start server with host binding:
   ```bash
   # Python
   python -m http.server 8000 --bind 0.0.0.0
   
   # Node.js
   http-server -p 8000 -a 0.0.0.0
   ```

3. Access from mobile:
   ```
   http://YOUR_COMPUTER_IP:8000
   ```

## 🌐 Production Deployment

### **GitHub Pages:**
1. Create GitHub repository
2. Upload quiz app files
3. Go to Settings → Pages
4. Select source branch
5. Access via: `https://username.github.io/repository-name/`

### **Netlify:**
1. Drag and drop quiz app folder to Netlify
2. Get instant live URL
3. Automatic HTTPS and CDN

### **Vercel:**
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts for deployment

## ✅ Recommended Setup for Development

### **For Windows Users:**
```bash
# Install Python (if not installed)
# Download from python.org

# Navigate to project
cd C:\path\to\quiz-app

# Start server
python -m http.server 8000

# Open browser
start http://localhost:8000
```

### **For Mac/Linux Users:**
```bash
# Navigate to project
cd /path/to/quiz-app

# Start server
python3 -m http.server 8000

# Open browser
open http://localhost:8000
```

## 🎯 Quick Commands Summary

| Server Type | Command | Access URL |
|-------------|---------|------------|
| Python | `python -m http.server 8000` | `http://localhost:8000` |
| Node.js | `npx http-server -p 8000` | `http://localhost:8000` |
| PHP | `php -S localhost:8000` | `http://localhost:8000` |
| Live Server | Right-click `index.html` | Auto-opens |
| XAMPP | Start Apache | `http://localhost/quiz-app/` |

## ⏱️ Timer Update

**Timer has been increased from 10 seconds to 30 seconds per question** for a more relaxed quiz experience!

## 🚀 Ready to Run!

Choose any option above and your Quiz Master app will be running in no time! The Python HTTP server is the simplest option for most users. 