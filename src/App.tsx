import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Meal, CourseType } from './types';
import HomeScreen from '../screens/HomeScreen';
import ManageMenuScreen from '../screens/ManageMenuScreen';
import GuestViewScreen from '../screens/GuestViewScreen';
import './styles/App.css';

const App: React.FC = () => {
  const [menuItems, setMenuItems] = useState<Meal[]>([]);

  const addMenuItem = (meal: Omit<Meal, 'id'>) => {
    const newMeal: Meal = {
      ...meal,
      id: Date.now(), // Simple ID generation
    };
    setMenuItems(prev => [...prev, newMeal]);
  };

  const removeMenuItem = (id: number) => {
    setMenuItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Router>
      <div className="app-container">
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/manage" className="nav-link">Manage Menu</Link>
          <Link to="/guest" className="nav-link">Guest View</Link>
        </nav>

        <Routes>
          <Route path="/" element={<HomeScreen menuItems={menuItems} />} />
          <Route 
            path="/manage" 
            element={
              <ManageMenuScreen 
                menuItems={menuItems} 
                onAddItem={addMenuItem} 
                onRemoveItem={removeMenuItem} 
              />
            } 
          />
          <Route 
            path="/guest" 
            element={<GuestViewScreen menuItems={menuItems} />} 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;