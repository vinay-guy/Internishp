# Local Deployment & Temporary Public Tunneling Guide

This guide explains how to run the **School ERP Prototype** locally on your machine and share it temporarily with your college group, professors, or evaluators using a secure, zero-config public tunnel.

---

## 1. Project Architecture Analysis

| Component | Specification |
| :--- | :--- |
| **Frontend Framework** | React 18 + Vite 6 + Tailwind CSS + React Router v7 |
| **Frontend Dev Command** | `npm run dev` (starts on port `3000`, bound to `0.0.0.0`) |
| **Backend Architecture** | **Client-Side Architecture (Static Prototype)**. State management, role authentication, roll calls, marks, fee ledger, and parent care logs run via React Context (`AppContext.jsx`) and browser `localStorage` (`school_erp_store_v1`). No external backend service or database is required! |
| **API Ports** | Port `3000` (Internal Vite Dev Server) |
| **Database Requirements** | None (in-browser mock persistence seeded automatically from `src/data/seedData.js`) |
| **ML Models & Dependencies**| None |
| **Configuration Files** | `vite.config.js` (configured with `host: '0.0.0.0'` & `allowedHosts: true` for tunnel traffic), `tailwind.config.js`, `package.json` |

> [!NOTE]
> Because the application state runs client-side with `localStorage`, each person opening the public tunnel URL gets their own interactive instance of the School ERP. Any changes they make (taking attendance, marking fees, sending care notes) function in real time on their device.

---

## 2. Prerequisites & Installation

1. **Node.js**: Version 18+ installed on your computer.
2. **Dependencies**: Already installed in `node_modules` (or run `npm install` if cloning fresh).
3. **Tunnel Client (`cloudflared.exe`)**:
   - The standalone `cloudflared.exe` binary is already included directly in this directory for convenience.
   - Cloudflare Quick Tunnels require **no account, no sign-up, no authtoken, and no credit card**.

---

## 3. Quick Start (Single-Command Launch)

You can launch both the local application and the public tunnel with a single command:

### Option A: Double-Click or Batch File (Windows Command Prompt)
```cmd
.\start-demo.bat
```
*(Or simply double-click `start-demo.bat` in File Explorer)*

### Option B: PowerShell
```powershell
.\start-demo.ps1
```

### Option C: Two-Terminal Manual Start
If you prefer running them in separate terminal windows:

* **Terminal 1 (Start Frontend):**
  ```bash
  npm run dev
  ```
  *(Verify it is running at `http://localhost:3000`)*

* **Terminal 2 (Start Public Tunnel):**
  ```bash
  npm run tunnel
  ```
  *(Or execute: `.\cloudflared.exe tunnel --url http://localhost:3000`)*

---

## 4. How to Obtain & Share the Public URL

When you launch the tunnel, Cloudflare will display an output box in the terminal:

```
+--------------------------------------------------------------------------------------------+
|  Your quick Tunnel has been created! Visit it at (it may take some time to be reachable):  |
|  https://xxxx-xxxx-xxxx-xxxx.trycloudflare.com                                             |
+--------------------------------------------------------------------------------------------+
```

### Active Public URL (Current Session)
Your active temporary link is:
👉 **`https://resistant-types-carrying-reveal.trycloudflare.com`**

### What to Share with Your Group:
You can share the root link or any specific portal link:

| Portal | URL | Demo Credentials |
| :--- | :--- | :--- |
| **Main Portal Gate** | `https://<tunnel-id>.trycloudflare.com/login` | Click any role button to explore |
| **Admin / Principal Portal** | `https://<tunnel-id>.trycloudflare.com/login/admin` | Click "Sign In as Principal" |
| **Staff Portal (Primary & Nursery)** | `https://<tunnel-id>.trycloudflare.com/login/staff` | Select Ms. Ananya (Nursery) or Mr. Rajesh (Class 3-A) |
| **Parent Portal (Multi-Child)** | `https://<tunnel-id>.trycloudflare.com/login/parent` | Click "Sign In as Guardian" (Switch between Kabir, Aarav & Ananya) |

---

## 5. Why Cloudflare Tunnel Was Selected

| Feature | Cloudflare Quick Tunnel (`cloudflared`) | ngrok (Free Tier) | localtunnel |
| :--- | :--- | :--- | :--- |
| **Account Required?** | ❌ **No sign-up or authtoken needed** | ⚠️ Yes (requires ngrok.com login & auth token) | ❌ No |
| **Interstitial Warning Screen?** | ❌ **None** (loads app directly) | ⚠️ Forces testers to click "Visit Site" warning | ⚠️ Asks visitors to enter host's public IP |
| **HTTPS Support?** | ✅ Automatic SSL certificate | ✅ Yes | ✅ Yes |
| **Speed & Reliability** | ✅ Global Cloudflare Edge network | ✅ Good | ⚠️ Periodic 504 gateway timeouts |

---

## 6. Alternative: Using ngrok (If Preferred)

If you or your college requires **ngrok** instead:

1. Download ngrok or install via winget:
   ```powershell
   winget install ngrok.ngrok
   ```
2. Authenticate ngrok (get free token from [dashboard.ngrok.com](https://dashboard.ngrok.com)):
   ```bash
   ngrok config add-authtoken <YOUR_NGROK_AUTHTOKEN>
   ```
3. Expose port 3000:
   ```bash
   ngrok http 3000
   ```
4. Copy the `https://xxxx.ngrok-free.app` URL shown in the terminal.

---

## 7. How to Stop the Deployment

When your testing or presentation is finished:
1. In the terminal window running the tunnel, press **`Ctrl + C`**.
2. In the terminal window running `npm run dev`, press **`Ctrl + C`** (or close the window).
3. Once closed, the public URL immediately terminates and is no longer accessible to anyone. Your computer is completely detached from the internet tunnel.

---

## 8. Security & Privacy Safeguards

- **Isolated Ephemeral Session**: The tunnel strictly proxies HTTP traffic from port `3000`. It does NOT expose your computer's filesystem, desktop, or other ports.
- **No Secrets or Credentials**: This project uses simulated frontend authentication; no real student records, API keys, or database credentials exist on disk.
- **Git Protection**: `cloudflared.exe`, `.env` files, and temporary logs are ignored via `.gitignore`.

---

## 9. Troubleshooting

### Problem: "Blocked request. This host is not allowed."
- **Cause**: Vite 6 blocks unknown external hosts by default for security.
- **Fix**: Already configured in `vite.config.js`:
  ```js
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  }
  ```

### Problem: Port 3000 is already in use
- **Check active process**:
  ```powershell
  Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess
  ```
- **Stop existing process**:
  ```powershell
  Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force
  ```
- Then restart `npm run dev`.

### Problem: Windows Defender Firewall prompt
- When prompted, check **Private networks** and click **Allow access** so Windows allows `cloudflared.exe` or `node.exe` to accept network connections.
