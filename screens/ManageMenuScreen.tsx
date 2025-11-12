import React, { useState } from 'react';
import { Meal, CourseType } from '../src/types';
import '../../styles/App.css';

interface ManageMenuScreenProps {
  menuItems: Meal[];
  onAddItem: (meal: Omit<Meal, 'id'>) => void;
  onRemoveItem: (id: number) => void;
}

const ManageMenuScreen: React.FC<ManageMenuScreenProps> = ({ 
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
      <h1>Manage Menu</h1>
      
      <div className="manage-container">
        {/* Add Item Form */}
        <div>
          <h2>Add New Menu Item</h2>
          <form onSubmit={handleSubmit} className="form-group">
            <div className="form-field">
              <label htmlFor="name">Name: </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
                required
              />
            </div>
            
            <div className="form-field">
              <label htmlFor="price">Price: $</label>
              <input
                id="price"
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="form-input"
                required
              />
            </div>
            
            <div className="form-field">
              <label htmlFor="course">Course: </label>
              <select
                id="course"
                value={course}
                onChange={(e) => setCourse(e.target.value as CourseType)}
                className="form-select"
              >
                <option value="Starter">Starter</option>
                <option value="Main">Main</option>
                <option value="Dessert">Dessert</option>
              </select>
            </div>
            
            <button type="submit" className="submit-button">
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
           <div className="menu-grid">
              {menuItems.map(item => (
                <div key={item.id} className="menu-item-card">
                  <div className="menu-item-info">
                    <h4>{item.name}</h4>
                    <p>{item.course} - ${item.price.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="remove-button"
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

export default ManageMenuScreen;