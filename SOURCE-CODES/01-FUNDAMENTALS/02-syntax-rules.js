/**
 * ======================================
 * JAVASCRIPT İSİMLENDİRME KURALLARI (BAŞLANGIÇ)
 * ======================================
 *
 * AMAÇ:
 * - Okunabilir kod yazmak
 * - Herkesin anlayabileceği isimler kullanmak
 *
 * ALTIN KURALLAR:
 * - Türkçe karakter KULLANMA
 * - İsimler ne yaptığını söylesin
 * - Aynı projede hep aynı stil
 */

/* --------------------------------------
 * 1. DEĞİŞKENLER (variables)
 * --------------------------------------
 * camelCase kullanılır
 * ilk kelime küçük, sonrakiler BüyükHarf
 */

// ✅ Doğru
// let userName;
// let totalPrice;
// let isLoggedIn;

// ❌ Yanlış
// let user_name;
// let UserName;
// let kullanıcıAdı;


/* --------------------------------------
 * 2. SABİTLER (constants)
 * --------------------------------------
 * Değeri değişmeyenler
 * UPPER_SNAKE_CASE kullanılır
 */

// ✅ Doğru
// const MAX_USER_COUNT;
// const API_URL;

// ❌ Yanlış
// const maxUserCount;
// const ApiUrl;


/* --------------------------------------
 * 3. FONKSİYONLAR
 * --------------------------------------
 * camelCase + fiil
 * Fonksiyon ne yapıyor açıkça belli olmalı
 */

// ✅ Doğru
// function getUser();
// function calculateTotal();
// function validateEmail();


// ❌ Yanlış
// function total();
// function user_get();
// function emailKontrol();


/* --------------------------------------
 * 4. SINIFLAR (class)
 * --------------------------------------
 * PascalCase kullanılır
 * İsim (noun) olmalı
 */

// ✅ Doğru
// class User;
// class ShoppingCart;
// class DatabaseConnection;


// ❌ Yanlış
// class user;
// class shopping_cart;
// class Kullanici;


/* --------------------------------------
 * 5. DOSYA İSİMLERİ
 * --------------------------------------
 * kebab-case + küçük harf
 */

// ✅ Doğru
// user-service.js
// auth-controller.js
// database-config.js

// ❌ Yanlış
// UserService.js
// user_service.js
// kullanıcı-servisi.js


/* --------------------------------------
 * 6. KISA İPUÇLARI
 * --------------------------------------
 *
 * - i, j sadece döngülerde kullanılır
 * - Kısaltma yapma (usr yerine user)
 * - Okuyan kişi kodu tahmin etmemeli
 * - Kod kendini anlatmalı
 */

/*
 * ÖZET TABLO:
 *
 * değişken   → camelCase
 * sabit      → UPPER_SNAKE_CASE
 * fonksiyon  → camelCase + fiil
 * sınıf      → PascalCase
 * dosya      → kebab-case
 *
 * Temiz isim = temiz kod ✅
 */
