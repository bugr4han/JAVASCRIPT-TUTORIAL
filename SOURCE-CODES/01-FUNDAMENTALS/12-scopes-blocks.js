/*
    Scope (Kapsam): Bir değişkenin nerelerde erişilebilir olduğunu belirler.

    1. Global Scope (Genel Kapsam):
        - Bir değişken global olarak tanımlanmışsa, o değişkene dosyanın her yerinden erişebilirsin.
        - Fonksiyonlar, bloklar (if, for, vb.) dışında tanımlanır.
        - Örnek:
            var x = 10; // Global scope

            function test() {
                console.log(x); // Erişilebilir
            }

            console.log(x); // Erişilebilir

    2. Function Scope (Fonksiyon Kapsamı):
        - Bir değişken bir fonksiyonun içinde tanımlanmışsa, sadece o fonksiyon içinde erişilebilir.
        - `var`, `let` ve `const` bu kapsamda çalışır, ancak `var` bloklara değil sadece fonksiyonlara bağlıdır.
        - Örnek:
            function myFunction() {
                var y = 20; // Function scope
                console.log(y); // Erişilebilir
            }

            console.log(y); // HATA! Erişilemez

    3. Block Scope (Blok Kapsamı):
        - `let` ve `const` ile tanımlanan değişkenler, sadece bulundukları blok (örneğin if, for, süslü parantez {}) içinde geçerlidir.
        - `var` block scope’a sahip değildir, sadece function scope’a sahiptir.
        - Örnek:
            {
                let z = 30;
                const k = 40;
                console.log(z); // Erişilebilir
                console.log(k); // Erişilebilir
            }

            console.log(z); // HATA! Erişilemez
            console.log(k); // HATA! Erişilemez
*/