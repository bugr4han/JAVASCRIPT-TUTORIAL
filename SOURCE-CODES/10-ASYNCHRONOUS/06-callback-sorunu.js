// Asenkron JavaScript - Callback Nedir ?

const user = [
  { userId: 5, post: "Post 1" },
  { userId: 5, post: "Post 2" },
  { userId: 6, post: "Post 1" },
  { userId: 7, post: "Post 1" },
];

function getUserId() {
  setTimeout(() => {
    return 5;
  }, 1000);
}

function getPostByUserId(userId) {
  setTimeout(() => {
    user.forEach((i) => {
      if (i.userId === userId) {
        console.log(i.post);
      }
    });
  }, 500);
}

let userId = getUserId();
getPostByUserId(userId);

// -------------------------------------------------------------------------------

// Çözüm

// Kullanıcı verileri
const users = [
  { userId: 5, post: "Post 1" },
  { userId: 5, post: "Post 2" },
  { userId: 6, post: "Post 1" },
  { userId: 7, post: "Post 1" },
];

/*
    ✅ Callback Nedir?
    Callback, bir fonksiyona parametre olarak verilen ve o fonksiyonun bir işlemi bitirdikten sonra çağırdığı başka bir fonksiyondur.
    Asenkron işlemlerde, örneğin veri çekme veya zaman aşımı gibi işlemler bittiğinde ne yapılacağını belirtmek için kullanılır.
*/

// Asenkron olarak userId'yi alma (1 saniye sonra)
function getUserId(callback) {
  setTimeout(() => {
    const userId = 5;
    callback(userId); // işlem bitince callback fonksiyonunu çağır
  }, 1000);
}

// Belirtilen userId'ye ait post'ları yazdırma
function getPostByUserId(userId) {
  setTimeout(() => {
    console.log("Kullanıcının Postları:");
    users.forEach((item) => {
      if (item.userId === userId) {
        console.log("- " + item.post);
      }
    });
  }, 500);
}

// Fonksiyonları callback ile zincirleme şekilde kullan
getUserId(getPostByUserId);
