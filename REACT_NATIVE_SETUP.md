# SmartEco Mobile App - React Native CLI Setup Guide

## Prerequisites Check

Run these commands to check your setup:

```bash
node --version    # Should be v18 or higher
npm --version     # Should be 9 or higher
java -version     # Should be JDK 11 or higher
```

## Step-by-Step Setup (Windows)

### 1. Install Required Software

#### A. Node.js ✅ (Already Installed)
- You have Node.js installed

#### B. Java Development Kit (JDK)
```bash
# Download and install JDK 11 or higher
# https://www.oracle.com/java/technologies/javase-jdk11-downloads.html
```

**Set JAVA_HOME environment variable:**
1. Search "Environment Variables" in Windows
2. Add new System Variable:
   - Name: `JAVA_HOME`
   - Value: `C:\Program Files\Java\jdk-11` (your JDK path)
3. Add to Path: `%JAVA_HOME%\bin`

#### C. Android Studio
1. Download: https://developer.android.com/studio
2. Install with default settings
3. During setup, ensure these are checked:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device (AVD)

#### D. Android SDK Setup
1. Open Android Studio
2. Go to: Settings → Appearance & Behavior → System Settings → Android SDK
3. Install:
   - Android 13.0 (Tiramisu) - API Level 33
   - Android SDK Build-Tools
   - Android Emulator
   - Android SDK Platform-Tools

**Set ANDROID_HOME environment variable:**
1. Add new System Variable:
   - Name: `ANDROID_HOME`
   - Value: `C:\Users\vetri\AppData\Local\Android\Sdk`
2. Add to Path:
   - `%ANDROID_HOME%\platform-tools`
   - `%ANDROID_HOME%\emulator`
   - `%ANDROID_HOME%\tools`
   - `%ANDROID_HOME%\tools\bin`

### 2. Create React Native Project

```bash
cd c:\Users\vetri\OneDrive\Documents\SmartEco
npx react-native@latest init SmartEcoMobile
cd SmartEcoMobile
```

### 3. Install Dependencies

```bash
# Navigation
npm install @react-navigation/native @react-navigation/stack @react-navigation/drawer
npm install react-native-screens react-native-safe-area-context
npm install react-native-gesture-handler react-native-reanimated

# UI & Charts
npm install react-native-svg
npm install react-native-chart-kit
npm install react-native-linear-gradient

# WebSocket
npm install @react-native-community/netinfo

# Icons
npm install react-native-vector-icons

# Utilities
npm install axios
npm install @react-native-async-storage/async-storage
```

### 4. Android Configuration

Edit `android/app/build.gradle`:
```gradle
android {
    compileSdkVersion 33
    
    defaultConfig {
        minSdkVersion 21
        targetSdkVersion 33
    }
}
```

### 5. iOS Configuration (Optional - Mac only)

```bash
cd ios
pod install
cd ..
```

### 6. Test Setup

```bash
# Start Metro bundler
npm start

# In another terminal, run Android
npm run android
```

## Quick Setup Script (Run After Installing JDK & Android Studio)

Save this as `setup-mobile.bat`:

```batch
@echo off
echo ========================================
echo SmartEco Mobile App Setup
echo ========================================

cd c:\Users\vetri\OneDrive\Documents\SmartEco

echo.
echo [1/4] Creating React Native project...
call npx react-native@latest init SmartEcoMobile --skip-install

cd SmartEcoMobile

echo.
echo [2/4] Installing dependencies...
call npm install

echo.
echo [3/4] Installing additional packages...
call npm install @react-navigation/native @react-navigation/stack @react-navigation/drawer react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated react-native-svg react-native-chart-kit react-native-linear-gradient @react-native-community/netinfo react-native-vector-icons axios @react-native-async-storage/async-storage

echo.
echo [4/4] Linking native dependencies...
call npx react-native link

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Open Android Studio
echo 2. Create an Android Virtual Device (AVD)
echo 3. Run: npm run android
echo.
pause
```

## Troubleshooting

### Issue: "JAVA_HOME is not set"
**Solution:** Set JAVA_HOME environment variable (see Step 1B)

### Issue: "SDK location not found"
**Solution:** 
1. Create `android/local.properties`
2. Add: `sdk.dir=C:\\Users\\vetri\\AppData\\Local\\Android\\Sdk`

### Issue: "Unable to load script"
**Solution:**
```bash
npm start -- --reset-cache
```

### Issue: Emulator not starting
**Solution:**
1. Open Android Studio
2. Tools → AVD Manager
3. Create new Virtual Device
4. Choose Pixel 4 with API 33

## Verification Checklist

- [ ] Node.js installed (v18+)
- [ ] JDK installed (11+)
- [ ] Android Studio installed
- [ ] Android SDK installed (API 33)
- [ ] JAVA_HOME set
- [ ] ANDROID_HOME set
- [ ] React Native project created
- [ ] Dependencies installed
- [ ] Emulator created
- [ ] App runs on emulator

## Next Steps After Setup

Once setup is complete, I'll create:
1. App navigation structure
2. Dashboard screen with real-time graphs
3. WebSocket integration
4. Glassmorphism UI components
5. All other screens

Estimated time: 
- Setup: 1-2 hours (one-time)
- Development: 6-8 hours
