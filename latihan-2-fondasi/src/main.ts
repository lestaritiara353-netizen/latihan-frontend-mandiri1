
import "./style.css";

// 1. Membuat tipe User
type User = {
  id: number;
  name: string;
  age: number;
};

// 2. Membuat data pengguna
const users: User[] = [
  { id: 1, name: "Ani", age: 20 },
  { id: 2, name: "Budi", age: 17 },
  { id: 3, name: "Citra", age: 22 },
  { id: 4, name: "Doni", age: 16 },
  { id: 5, name: "Eka", age: 25 },
  { id: 6, name: "Fani", age: 18 }
];

// 3. Membuat fungsi groupByAge
function groupByAge(users: User[]): {
  adult: User[];
  minor: User[];
} {
  const adult = users.filter(user => user.age >= 18);

  const minor = users.filter(user => user.age < 18);

  return {
    adult,
    minor
  };
}

// 4. Memanggil fungsi
const groupedUsers = groupByAge(users);

console.log("Pengguna dewasa:", groupedUsers.adult);

console.log("Pengguna di bawah umur:", groupedUsers.minor);


// 5. Tipe data untuk respons API
type ApiUser = {
  id: number;
  name: string;
  username: string;
  email: string;
};


// 6. Mengambil data dari API
async function getUsers(): Promise<ApiUser[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const data: ApiUser[] = await response.json();

  return data;
}


// 7. Menghubungkan tombol HTML dengan API
const loadButton =
  document.querySelector<HTMLButtonElement>("#load-users");

const userList =
  document.querySelector<HTMLUListElement>("#user-list");

const apiStatus =
  document.querySelector<HTMLParagraphElement>("#api-status");

if (loadButton && userList && apiStatus) {
  loadButton.addEventListener("click", async () => {
    apiStatus.textContent = "Sedang mengambil data...";

    userList.replaceChildren();

    try {
      const apiUsers = await getUsers();

      apiUsers.forEach(user => {
        const item = document.createElement("li");

        item.textContent = `${user.name} - ${user.email}`;

        userList.appendChild(item);
      });

      apiStatus.textContent =
        `Berhasil mengambil ${apiUsers.length} pengguna.`;

    } catch (error: unknown) {
      if (error instanceof Error) {
        apiStatus.textContent = error.message;
      } else {
        apiStatus.textContent = "Terjadi kesalahan.";
      }

      console.error("Gagal mengambil data:", error);
    }
  });
}
