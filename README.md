# Android Vibe Codeing Scripter 🚀

Android Vibe Codeing Scripter is a premium, AI-powered code editor for Android, designed with a stunning glassmorphic "Vibe" aesthetic. It features a local LLM integration for on-device code generation, a side-by-side file explorer, and a robust multi-format export system.

<p align="center">
  <img src="screenshots/vibe_design.png" width="45%" />
  <img src="screenshots/vibe_demo.webp" width="45%" />
</p>

## ✨ Features

- **Local LLM Integration**: Run Gemma 4 (e2b/e4b) directly on your device for fast, private code generation.
- **AI Agent Panel**: Interactive chat interface with "Insert at Cursor" support and **On-demand Model Downloader**.
- **On-Device LLM**: Fetches Gemma 2b weights (2.1GB) natively to the device on first run for offline AI scripter capabilities.
- **Glassmorphic UI**: High-fidelity dark mode with electric teal accents, inspired by modern developer aesthetics.
- **Multi-Format Export**: Export your files in **JavaScript (.js), Python (.py), Java (.java), or Plain Text (.txt)**.
- **Responsive Layout**: Optimized for mobile with adaptive overlays and auto-collapsing panels.
- **Integrated Explorer**: Easily switch between project files and components.

## 🛠️ Tech Stack

- **Framework**: React Native with Expo (SDK 54)
- **AI Engine**: `llama.rn` (llama.cpp wrapper for React Native)
- **UI Components**: Lucide Icons, Custom Glassmorphic Theme
- **State Management**: React Hooks (useContext, useMemo, useState)
- **File System**: `expo-file-system`, `expo-sharing`

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- Android Studio & SDK
- A physical Android device or Emulator

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/AndroidVibeCodeingScripter.git
   cd AndroidVibeCodeingScripter
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run on Android:**
   ```bash
   npx expo run:android
   ```

4. **Prepare the AI Engine:**
   - Open the app on your device.
   - Go to the **AI Agent Panel** (Sparkles icon).
   - Tap **"Download AI Model"** to fetch the Gemma weights (2.1GB).
   - Once complete, start chatting with your on-device scripter!

5. **Web Preview:**
   ```bash
   npx expo start --web
   ```

## 📂 Project Structure

- `src/components/`: Core UI components (Sidebar, Editor, AgentPanel, etc.)
- `src/models/`: AI/Llama logic and abstraction layer.
- `src/styles/`: Theme and global styling tokens.
- `App.tsx`: Main application container and responsive logic.

## 📝 Multi-Language Support

Use the **Share** icon in the editor header to export your code into different programming languages. The scripter intelligently wraps your AI-generated snippets for the selected environment.

---

*Built with ❤️ for the Android developer community.*
