/*
============================================
IF ve SWITCH ARASINDAKİ FARKLAR
============================================
*/

/*
1) KULLANIM AMAÇLARI
- if:
  Genel amaçlı bir kontrol yapısıdır.
  Her türlü koşul, mantıksal ifade veya karşılaştırma için kullanılabilir.

- switch:
  Daha çok sabit değerlere göre dallanma yapmak için kullanılır.
  Bir değişkenin belirli değerlere eşit olup olmadığı kontrol edilir.
*/

/*
2) ESNEKLİK
- if:
  Karmaşık ve birden fazla koşul içeren durumlar için uygundur.
  Mantıksal operatörler (&&, ||), karşılaştırmalar ve aralıklar kullanılabilir.

- switch:
  Daha sınırlıdır.
  Genellikle tek bir değişken ve sabit değerler üzerinden çalışır.
*/

/*
3) PERFORMANS
- if:
  Koşullar yukarıdan aşağıya sırayla kontrol edilir.
  Çok uzun if-else zincirlerinde performans maliyeti artabilir.

- switch:
  Sabit değerler söz konusuysa JavaScript motorları tarafından
  daha verimli çalışacak şekilde optimize edilebilir.
*/

/*
4) KOD OKUNABİLİRLİĞİ
- if:
  Az sayıda koşul varsa okunaklıdır.
  Ancak koşullar arttıkça karmaşıklaşabilir.

- switch:
  Çok sayıda sabit değer kontrol ediliyorsa
  daha temiz ve anlaşılır bir yapı sunar.
*/

/*
5) KAPSAM VE KULLANIM
- if:
  Tüm veri tipleri ve ifadelerle kullanılabilir.

- switch:
  Genellikle number, string gibi
  karşılaştırılabilir sabit değerlerle kullanılır.
*/

/*
6) VARSAYILAN DAVRANIŞ
- if:
  else bloğu ile hiçbir koşul sağlanmazsa
  çalışacak kod tanımlanabilir (opsiyoneldir).

- switch:
  default etiketi ile
  eşleşmeyen tüm durumlar için bir davranış belirlenir.
*/

/*
7) DALLANMA (BREAK KULLANIMI)
- if:
  Koşul sağlanınca ilgili blok çalışır,
  ek bir break gerekmez.

- switch:
  Her case sonunda break kullanılmazsa
  bir sonraki case çalışmaya devam eder.
  Buna "fall-through" denir.
*/
