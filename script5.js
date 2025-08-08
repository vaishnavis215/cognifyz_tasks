// Fetching user data from API
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Failed to load data");
    }
    return response.json();
  })
  .then((users) => {
    displayUsers(users);
  })
  .catch((error) => {
    document.getElementById("user-list").innerText =
      "Failed to fetch user data.";
    console.error(error);
  });

// Function to render users in the DOM
function displayUsers(users) {
  const container = document.getElementById("user-list");

  users.forEach((user) => {
    const card = document.createElement("div");
    card.className = "user-card";

    card.innerHTML = `
            <h2>${user.name}</h2>
            <p><strong>Username:</strong> ${user.username}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> <a href="http://${user.website}" target="_blank">${user.website}</a></p>
            <p><strong>Address:</strong> ${user.address.suite}, ${user.address.street}, ${user.address.city} - ${user.address.zipcode}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        `;

    container.appendChild(card);
  });
}
