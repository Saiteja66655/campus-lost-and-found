const API_URL = "http://localhost:5000/api/items";

// Load items (all / lost / found)
async function loadItems(status = "") {
  let url = API_URL;

  if (status) {
    url += `?status=${status}`;
  }

  const res = await fetch(url);
  const items = await res.json();

  const container = document.getElementById("items");
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML =
      "<p class='text-center text-gray-500'>No items found</p>";
    return;
  }

  items.forEach(item => {
    container.innerHTML += `
      <div class="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 ${
    item.status === "lost" ? "border-red-500" : "border-green-500"
  }">
    <div class="flex justify-between items-start">
      <div>
        <h3 class="text-lg font-bold">${item.title}</h3>
        <p class="text-gray-600 text-sm">${item.description}</p>
      </div>
      <span class="text-xs px-3 py-1 rounded-full font-semibold ${
        item.status === "lost"
          ? "bg-red-100 text-red-700"
          : "bg-green-100 text-green-700"
      }">
        ${item.status.toUpperCase()}
      </span>
    </div>

    <div class="mt-3 text-sm text-gray-700 space-y-1">
      <p><b>Category:</b> ${item.category}</p>
      <p><b>Location:</b> ${item.location}</p>
      <p><b>Contact:</b> ${item.contactInfo}</p>
    </div>

    <div class="flex flex-wrap gap-3 mt-4">
      <button
        onclick="updateLocation('${item._id}')"
        class="px-3 py-1 text-sm rounded bg-blue-600 hover:bg-blue-700 text-white transition">
        Update Location
      </button>

      ${
        item.status === "lost"
          ? `<button
              onclick="updateStatus('${item._id}')"
              class="px-3 py-1 text-sm rounded bg-green-600 hover:bg-green-700 text-white transition">
              Mark as Found
            </button>`
          : ""
      }

      <button
        onclick="deleteItem('${item._id}')"
        class="px-3 py-1 text-sm rounded bg-red-600 hover:bg-red-700 text-white transition">
        Delete
      </button>
    </div>
  </div>
`;
  });
}

// Add new item
async function addItem() {
  const data = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    category: document.getElementById("category").value,
    location: document.getElementById("location").value,
    contactInfo: document.getElementById("contactInfo").value,
    status: document.getElementById("status").value,
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  loadItems();
}

// Update lost → found
async function markAsFound(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      status: "found",
      location: "Security Office",
    }),
  });

  loadItems();
}

// Update location only
async function updateLocation(id) {
  const newLocation = prompt("Enter new location:");
  if (!newLocation) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      location: newLocation,
    }),
  });

  loadItems();
}

// Delete item
async function deleteItem(id) {
  if (!confirm("Are you sure you want to delete this item?")) return;

  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  loadItems();
}

// Load items on page open
loadItems();
