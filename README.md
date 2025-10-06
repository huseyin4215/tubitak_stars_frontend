<<<<<<< HEAD
# 📚 LibNote - Educational Social Platform

A modern, student-friendly mobile application built with React Native and Expo for sharing, discovering, and discussing course notes, solutions, and learning materials in a collaborative environment.

## 🚀 SET UP

### Kurulum Adımları

```bash
# 1. Projeyi klonlayın
git clone <repository-url>
cd frontend

# 2. Node.js projesi için bağımlılıkları kurun
npm install

# 3. Expo CLI'yi global olarak kurun
npm install -g @expo/cli

# 4. Geliştirme sunucusunu başlatın
npm start
```

### Platform'a Göre Çalıştırma

```bash
# iOS Simulator
npm run ios

# Android Emulator  
npm run android

# Web Browser
npm run web
```

## 📦 Kullanılan Kütüphaneler

### Temel Teknolojiler
- **React Native** (0.81.4) - Cross-platform mobil geliştirme
- **Expo** (~54.0.12) - Geliştirme platformu ve build araçları
- **React** (19.1.0) - UI kütüphanesi
- **TypeScript** (^5.9.3) - Tip güvenli geliştirme

### Navigasyon
- **@react-navigation/native** (^7.1.17) - Ana navigasyon kütüphanesi
- **@react-navigation/stack** (^7.4.8) - Stack navigasyon
- **@react-navigation/bottom-tabs** (^7.4.7) - Alt tab navigasyon
- **react-native-screens** (^4.16.0) - Native screen optimizasyonu
- **react-native-safe-area-context** (^5.6.1) - Güvenli alan yönetimi

### UI ve Tasarım
- **react-native-paper** (^5.14.5) - Material Design bileşenleri
- **@expo/vector-icons** (^15.0.2) - İkon kütüphanesi
- **react-native-vector-icons** (^10.3.0) - Ek ikon desteği
- **expo-linear-gradient** (^15.0.7) - Gradient arka planlar

### Medya ve Dosya Yönetimi
- **expo-image-picker** (^17.0.8) - Resim seçme ve yükleme
- **expo-font** (^14.0.8) - Font yönetimi

### Veri Saklama
- **@react-native-async-storage/async-storage** (^2.2.0) - Yerel veri saklama

### Geliştirme Araçları
- **@types/react** (~19.1.10) - React TypeScript tipleri
- **@types/react-native** (^0.72.8) - React Native TypeScript tiplr
npm start

# iOS simülatöründe çalıştır
npm run ios

# Android emülatöründe çalıştır
npm run android

# Web tarayıcısında çalıştır
npm run web

# Production build oluştur
expo build

# Projeyi temizle (node_modules'ı sil ve yeniden kur)
rm -rf node_modules && npm install
```

## 🐛 Sorun Giderme

### Yaygın Sorunlar ve Çözümleri

**1. Metro bundler hatası:**
```bash
# Metro cache'i temizle
expo start --clear
```

**2. Node modules sorunları:**
```bash
# node_modules'ı sil ve yeniden kur
rm -rf node_modules
npm install
```

**3. Expo CLI bulunamıyor:**
```bash
# Expo CLI'yi yeniden kur
npm uninstall -g @expo/cli
npm install -g @expo/cli
```

**4. iOS Simulator açılmıyor:**
- Xcode'un yüklü olduğundan emin olun
- iOS Simulator'ı manuel olarak açın
- `expo start --ios` komutunu tekrar çalıştırın

**5. Android Emulator sorunları:**
- Android Studio'nun yüklü olduğundan emin olun
- Android SDK'nın doğru kurulduğunu kontrol edin
- Emulator'ı manuel olarak başlatın

## 📱 Platform Desteği

- **iOS**: 11.0 ve üzeri
- **Android**: API seviyesi 21 (Android 5.0) ve üzeri
- **Web**: React Native Web desteği olan modern tarayıcılar

---

**LibNote** - Empowering students through collaborative learning! 📚✨
=======
# tubitak_stars_frontend
>>>>>>> 83093490401ef4f8622ebcf8d460a97341e3dbf5
