# Suggestify: Flutter Implementation Blueprint

This document outlines the technical strategy for porting the **Suggestify** PWA to a native Flutter application, maintaining the high-contrast B&W glassmorphic aesthetic and smart wardrobe logic.

## 🏗️ Core Architecture
- **State Management**: `flutter_riverpod` (Recommended for its clean reactivity) or `provider`.
- **Local Persistence**: 
  - **Wardrobe Items**: `hive` (NoSQL, fast, great for images as bytes) or `sqflite`.
  - **Preferences**: `shared_preferences` (for `suggestionDelay` and `theme`).
- **Icons**: `lucide_icons_flutter`.
- **Navigation**: Custom `Stacked` or `Positioned` layout for the "Floating Island" Navbar.

## 🎨 UI System & Aesthetics
### 1. Glassmorphism in Flutter
Use the `BackdropFilter` widget with `ImageFilter.blur()` to achieve the premium blurred effect found in the current PWA.
```dart
ClipRRect(
  borderRadius: BorderRadius.circular(24),
  child: BackdropFilter(
    filter: ImageFilter.blur(sigmaX: 12, sigmaY: 12),
    child: Container(
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.05),
        border: Border.all(color: Colors.white.withOpacity(0.15)),
      ),
    ),
  ),
)
```

### 2. High-Contrast Theme
Define a custom `ThemeData` with a black scaffold background and pure white primary colors. Ensure `Outfit` (or similar sans-serif) font is imported in `pubspec.yaml`.

## 🧠 Core Logic Translation

### 1. Smart Suggestion Engine
Recreate the `generateCombo` logic using a `WardrobeRepository`.
- **Input**: `suggestionDelay` (int), `items` (List<Item>).
- **Logic**: Filter items where `lastWorn` is `null` OR `currentTime - lastWorn > suggestionDelay`.

### 2. The 'Mini-Ruler' Slider
Use a custom `SliderTheme` with a vertical thumb shape or build a custom `GestureDetector`-based painter for the 14-day ruler.

### 3. Native Haptics
Map `APP_CONFIG.HAPTICS` to `HapticFeedback`:
- **Navbar**: `HapticFeedback.lightImpact()`
- **Buttons**: `HapticFeedback.selectionClick()`

## 📂 Feature Breakdown

### Dashboard
- **Component**: `ShuffleCanvas`.
- **Behavior**: Trigger `OutfitGenerator` on shake (using `shake_detector` package).

### Wardrobe
- **Component**: `SliverGrid`.
- **Logic**: 1:1 Aspect Ratio using `SliverGridDelegateWithFixedCrossAxisCount`.

### Add Piece
- **Package**: `image_picker` for camera/gallery access.
- **Persistence**: Store image paths or base64 strings in the DB.

## 🚀 Dependencies Checklist (`pubspec.yaml`)
```yaml
dependencies:
  flutter_riverpod: ^2.x.x
  hive_flutter: ^1.x.x
  image_picker: ^1.x.x
  lucide_icons_flutter: ^1.x.x
  shared_preferences: ^2.x.x
  vibration: ^1.x.x # For custom haptic durations
```

---

*   &copy; 2026 Suggestify. Your Digital Wardrobe Agent.
