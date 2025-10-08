import { useState, useEffect } from "react";
import { createItem, updateItem, type Item } from "../api";

interface ItemFormProps {
  editingItem?: Item | null;
  onClose: () => void;
}

export default function ItemForm({ editingItem, onClose }: ItemFormProps) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [quantity, setQuantity] = useState<number | "">("");
  const [price, setPrice] = useState<number | "">("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setSku(editingItem.sku);
      setQuantity(editingItem.quantity);
      setPrice(editingItem.price);
      setDescription(editingItem.description || "");
    } else {
      setName("");
      setSku("");
      setQuantity("");
      setPrice("");
      setDescription("");
    }
  }, [editingItem]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    const itemData = {
      name,
      sku,
      quantity: Number(quantity) || 0,
      price: Number(price) || 0,
      description,
    };

    if (editingItem) {
      await updateItem(editingItem.id, itemData);
    } else {
      await createItem(itemData);
    }

    onClose();
  }

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>{editingItem ? "Edit Item" : "Add New Item"}</h2>
        <button type="button" className="close-btn" onClick={onClose}>
          ×
        </button>
      </div>

      <form onSubmit={onSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="SKU"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) =>
            setQuantity(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
        <input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="form-actions">
          <button type="button" onClick={onClose} className="cancel-btn">
            Cancel
          </button>
          <button type="submit">
            {editingItem ? "Update Item" : "Add Item"}
          </button>
        </div>
      </form>
    </div>
  );
}
