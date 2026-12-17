
const users = [
  { id: 1, name: "Ani", age: 20 },
  { id: 2, name: "Budi", age: 17 },
  { id: 3, name: "Citra", age: 22 },
  { id: 4, name: "Doni", age: 16 },
  { id: 5, name: "Eka", age: 25 },
  { id: 6, name: "Fani", age: 18 }
];

// A. Mengambil nama semua pengguna dewasa
const adultNames = users
  .filter(user => user.age >= 18)
  .map(user => user.name);

console.log("Nama pengguna dewasa:", adultNames);

// B. Menghitung rata-rata umur
const totalAge = users.reduce((sum, user) => {
  return sum + user.age;
}, 0);

const averageAge = totalAge / users.length;

console.log("Rata-rata umur:", averageAge);

// C. Mencari pengguna dengan ID 3
const userWithId3 = users.find(user => user.id === 3);

console.log("Pengguna dengan ID 3:", userWithId3);
