const BASE = import.meta.env.VITE_API_URL;

export type Item = {
  id: number;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  description?: string | null;
};

export async function fetchItems(search?: string): Promise<Item[]> {
  const url = search
    ? `${BASE}/api/items?search=${encodeURIComponent(search)}`
    : `${BASE}/api/items`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("failed to fetch items");
  return res.json();
}

export async function createItem(body: {
  name: string;
  sku: string;
  quantity: number;
  price: number;
  description?: string;
}) {
  const res = await fetch(`${BASE}/api/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("failed to create item");
  return res.json();
}

export async function updateItem(
  id: number,
  body: {
    name: string;
    sku: string;
    quantity: number;
    price: number;
    description?: string;
  }
) {
  const res = await fetch(`${BASE}/api/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("failed to update item");
  return res.json();
}

export async function deleteItem(id: number) {
  const res = await fetch(`${BASE}/api/items/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("failed to delete item");
  return res.json();
}
