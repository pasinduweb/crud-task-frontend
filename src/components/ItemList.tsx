import { useEffect, useState } from "react";
import { fetchItems, deleteItem, type Item } from "../api";

interface ItemListProps {
  onEditItem: (item: Item) => void;
  refreshTrigger: number;
  onAddItem: () => void;
}

export default function ItemList({
  onEditItem,
  refreshTrigger,
  onAddItem,
}: ItemListProps) {
  const [items, setItems] = useState<Item[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(query?: string) {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchItems(query);
      setItems(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    load(search);
  }, [refreshTrigger, search]);

  async function handleDelete(id: number) {
    if (!confirm("Delete this item?")) return;
    await deleteItem(id);
    load(search);
  }

  return (
    <>
      <div className="toolbar">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or SKU"
        />
        <button onClick={() => load(search)} disabled={loading}>
          Search
        </button>
        <button className="add-btn" onClick={onAddItem}>
          Add Item
        </button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {loading && <p>Loading…</p>}
      {!loading && items.length === 0 && <p>No items found.</p>}

      {items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
              <th>Qty</th>
              <th>Price (LKR)</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id}>
                <td>{it.name}</td>
                <td>{it.sku}</td>
                <td>{it.quantity}</td>
                <td>{it.price.toFixed(2)}</td>
                <td>{it.description}</td>
                <td>
                  <button onClick={() => onEditItem(it)}>Edit</button>
                  <button onClick={() => handleDelete(it.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
