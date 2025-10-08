import { useState } from "react";
import ItemList from "./ItemList";
import ItemForm from "./ItemForm";
import type { Item } from "../api";

export default function InventoryManager() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [refreshList, setRefreshList] = useState(0);
  const handleOpenForm = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleEditItem = (item: Item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingItem(null);
    setRefreshList((prev) => prev + 1); // Increment to trigger list refresh
  };

  return (
    <>
      <div className="header">
        <h1>Inventory</h1>
      </div>

      <ItemList
        onEditItem={handleEditItem}
        refreshTrigger={refreshList}
        onAddItem={handleOpenForm}
      />

      {showForm && (
        <div className="modal-overlay" onClick={handleCloseForm}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <ItemForm editingItem={editingItem} onClose={handleCloseForm} />
          </div>
        </div>
      )}
    </>
  );
}
