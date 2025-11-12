// src/screens/MenuEditorScreen.tsx
import React, { useState } from 'react';
import { Meal, CourseType } from '../src/types';
import '../../styles/App.css';

interface MenuEditorScreenProps {
  menuItems: Meal[];
  onAddItem: (meal: Omit<Meal, 'id'>) => void;
  onRemoveItem: (id: number) => void;
}

const MenuEditorScreen: React.FC<MenuEditorScreenProps> = ({ 
  menuItems, 
  onAddItem, 
  onRemoveItem 
}) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [course, setCourse] = useState<CourseType>('Starter');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !price) {
      alert('Please fill in all fields');
      return;
    }

    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue <= 0) {
      alert('Please enter a valid price');
      return;
    }

    onAddItem({
      name,
      price: priceValue,
      course,
    });

    // Reset form
    setName('');
    setPrice('');
    setCourse('Starter');
  };

  return (
    <div>
      <h1>Menu Editor</h1>
      
      <div className="menu-editor-container">
        {/* Add Item Form */}
        <div>
          <h2>Add New Menu Item</h2>
          <form onSubmit={handleSubmit} className="editor-form">
            <div className="editor-form-field">
              <label htmlFor="itemName">Name: </label>
              <input
                id="itemName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="editor-form-input"
                required
                aria-required="true"
              />
            </div>
            
            <div className="editor-form-field">
              <label htmlFor="itemPrice">Price: $</label>
              <input
                id="itemPrice"
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="editor-form-input"
                required
                aria-required="true"
              />
            </div>
            
            <div className="editor-form-field">
              <label htmlFor="itemCourse">Course: </label>
              <select
                id="itemCourse"
                value={course}
                onChange={(e) => setCourse(e.target.value as CourseType)}
                className="editor-form-select"
                aria-label="Select course type"
                title="Select course type"
              >
                <option value="Starter">Starter</option>
                <option value="Main">Main</option>
                <option value="Dessert">Dessert</option>
              </select>
            </div>
            
            <button type="submit" className="editor-submit-button">
              Add Menu Item
            </button>
          </form>
        </div>

        {/* Current Menu Items */}
        <div>
          <h2>Current Menu Items ({menuItems.length})</h2>
          {menuItems.length === 0 ? (
            <p>No menu items added yet.</p>
          ) : (
            <div className="menu-items-grid">
              {menuItems.map(item => (
                <div key={item.id} className="editor-menu-item-card">
                  <div className="editor-menu-item-info">
                    <h4>{item.name}</h4>
                    <p>{item.course} - ${item.price.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="editor-remove-button"
                    aria-label={`Remove ${item.name} from menu`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuEditorScreen;
