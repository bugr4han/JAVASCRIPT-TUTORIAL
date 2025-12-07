class Araba {
  constructor() {
    this.renk = "";
    this.kapilar = 0;
    this.tekerlekler = 0;
    this.motor = "";
    this.model = "";
  }
}

// Araba nesnesi oluştur ve özellikleri ata
let car = new Araba();
car.renk = "Kırmızı";
car.kapilar = 4;
car.tekerlekler = 4;
car.motor = "16V";
car.model = "Renault";

// Motor bilgisini konsola yazdır
console.log(car.motor); // "16V" çıktısı verir

// ----------------------------------------------------------------------------------------------

// 1️⃣ Sınıf Tanımı (Class)
class Insan {
  // 2️⃣ Constructor (Yapıcı Metot)
  constructor(isim, soyisim, yas, maas) {
    this.isim = isim;
    this.soyisim = soyisim;
    this.yas = yas;
    this.maas = maas;
  }

  // 3️⃣ Metot (Davranış)
  bilgileriGoster() {
    console.log(`İsim   : ${this.isim}`);
    console.log(`Soyisim: ${this.soyisim}`);
    console.log(`Yaş    : ${this.yas}`);
    console.log(`Maaş   : ${this.maas}`);
  }
}

// 4️⃣ Nesne Oluşturma
const insan1 = new Insan("Enes", "Bayram", 23, 10000);
const insan2 = new Insan("Betül", "Çınar", 24, 7500);

// 5️⃣ Özelliklere Erişim
console.log(insan1.isim);
console.log(insan2.isim);

// 6️⃣ Metotları Çağırma
insan1.bilgileriGoster();
insan2.bilgileriGoster();

// ----------------------------------------------------------------------------------------------

// function Person(name,age){
//     this.name = name;
//     this.age = age;

// }
// Person.prototype.showInfos = function(){
//     console.log("İsim: " + this.name + " Yaş: " + this.age);
// }
// function Employee(name,age,salary){
//     Person.call(this,name,age);
//     this.salary = salary;
// }
// Employee.prototype = Object.create(Person.prototype);
// Employee.prototype.toString = function(){
//     console.log("Employee");
// }
// Employee.prototype.showInfos = function(){
//     console.log("İsim: " + this.name + " Yaş: " + this.age + " Maaş : " +this.salary);
// }
// const emp = new Employee("Mustafa",25,4000);

class Person {
  // Superclass, BaseClass
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  showInfos() {
    console.log("İsim: " + this.name + " Yaş: " + this.age);
  }
}
class Employee extends Person {
  // DerivedClass, Subclass,ChildClass
  constructor(name, age, salary) {
    // this.name = name;
    // this.age = age;
    super(name, age);
    this.salary = salary;
  }
  showInfos() {
    // Overriding
    console.log(
      "İsim: " + this.name + " Yaş: " + this.age + " Maaş : " + this.salary
    );
  }
  toString() {
    // Overriding
    console.log("Employee");
  }

  raiseSalary(amount) {
    // Ekstra
    this.salary += amount;
  }
}
const emp = new Employee("Mustafa", 25, 4000);
emp.raiseSalary(500);

// console.log(emp);
// emp.showInfos();

emp.showInfos();
emp.toString();

// ----------------------------------------------------------------------------------------------

// Syntactic Sugar

// function Employee(name,age,salary){
//     this.name = name;
//     this.age = age;
//     this.salary = salary;
// }
// Employee.prototype.showInfos = function(){
//     console.log("İsim:" + this.name + " Yaş: " + this.age + " Maaş: " + this.salary);

// }
// const emp = new Employee("Mustafa",25,4000);

// console.log(emp);

class Employee {
  constructor(name, age, salary) {
    // Constructr
    this.name = name;
    this.age = age;
    this.salary = salary;
  }
  showInfos() {
    console.log(
      "İsim:" + this.name + " Yaş: " + this.age + " Maaş: " + this.salary
    );
  }
}

const empl = new Employee("Mustafa", 25, 4000);

// console.log(emp);
empl.showInfos();
