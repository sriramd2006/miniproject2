const API_URL = "http://localhost:5000/items";

async function fetchItems() {
    const response = await fetch(API_URL);
    const items = await response.json();

    const list = document.getElementById("itemList");
    list.innerHTML = "";

    items.forEach(item => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - Qty: ${item.quantity}
            <button onclick="deleteItem(${item.id})">
                Delete
            </button>
        `;

        list.appendChild(li);
    });
}

async function addItem() {
    const name = document.getElementById("name").value;
    const quantity = document.getElementById("quantity").value;

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            quantity
        })
    });

    document.getElementById("name").value = "";
    document.getElementById("quantity").value = "";

    fetchItems();
}

async function deleteItem(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    fetchItems();
}

fetchItems();