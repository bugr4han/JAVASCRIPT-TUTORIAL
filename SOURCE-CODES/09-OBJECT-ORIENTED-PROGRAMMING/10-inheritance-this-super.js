//! INHERITANCE (MİRAS ALMA) NEDİR?
// Alt (subclass) sınıfların, üst (superclass) sınıfın özelliklerini ve metotlarını devralmasıdır.

//! super: Üst sınıfa erişim sağlar. super() ile üst sınıfın constructor'ı çağrılır.
//! this: Bulunduğu sınıfın örneğini (instance) ifade eder.

// Üst sınıf (Parent Class)
class Person {
  constructor(firstName, lastName, salary) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.salary = salary;
  }

  // Ortak bilgi yazdırma metodu
  writeInfo() {
    console.log(this.firstName, this.lastName, this.salary);
  }
}

// Alt sınıf - Student, Person'dan miras alır
class Student extends Person {
  constructor(firstName, lastName, salary) {
    super(firstName, lastName, salary); // Üst sınıfın constructor'ı çağrılır
  }

  writeInfo() {
    super.writeInfo(); // Üst sınıftaki metodu kullanır
  }
}

// Alt sınıf - Engineer, Person'dan miras alır
class Engineer extends Person {
  constructor(firstName, lastName, salary) {
    super(firstName, lastName, salary);
  }

  writeInfo() {
    super.writeInfo();
  }
}

// Nesneler oluşturulup bilgiler yazdırılır
const student1 = new Student("Enes", "Bayram", 10000);
const engineer1 = new Engineer("Aysun", "Meral", 14000);

student1.writeInfo(); // "Enes Bayram 10000"
engineer1.writeInfo(); // "Aysun Meral 14000"

// -----------------------------------------------------------------------------------------------

class Animal {
  constructor(name) {
    this.name = name;
  }

  makeSound() {
    console.log("Animal makes a sound!");
  }

  eat() {
    console.log("Animal is eating...");
  }

  sleep() {
    console.log("Animal is sleeping...");
  }
}

class Cat extends Animal {
  eat() {
    console.log("Cat is eating...");
  }

  sleep() {
    console.log("Cat is sleeping...");
  }
}

class Dog extends Animal {
  makeSound() {
    console.log("Dog is barking...");
  }

  eat() {
    console.log("Dog is eating...");
  }

  sleep() {
    console.log("Dog is sleeping...");
  }
}

// Helper function to print separator
function separator() {
  console.log("*********************************");
}

// Main execution
const animal1 = new Animal("Generic Animal");
const cat = new Cat("Whiskers");
const dog = new Dog("Buddy");

separator();
animal1.makeSound();
animal1.eat();
animal1.sleep();

separator();
cat.makeSound(); // Inherited from Animal
cat.eat();
cat.sleep();

separator();
dog.makeSound();
dog.eat();
dog.sleep();

separator();

// Polymorphism example
let animal;
animal = new Dog("Max");
animal.makeSound();
animal.eat();
animal.sleep();

separator();

animal = new Cat("Mittens");
animal.makeSound();
animal.eat();
animal.sleep();
