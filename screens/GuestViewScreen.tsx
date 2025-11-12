import React, { useState } from 'react';
import { Meal, CourseType } from '../src/types.js';
import '../../styles/App.css';

interface GuestViewScreenProps {
  menuItems: Meal[];
}

const GuestViewScreen: React.FC<GuestViewScreenProps> = ({ menuItems }) => {
  const [selectedCourse, setSelectedCourse] = useState<CourseType | 'All'>('All');

  const filteredItems = selectedCourse === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.course === selectedCourse);

  const courses: (CourseType | 'All')[] = ['All', 'Starter', 'Main', 'Dessert'];

  return (
    <div>
      <h1>Guest View</h1>
      
      <div className="filter-container">
        <label htmlFor="courseFilter">Filter by Course: </label>
        <select
          id="courseFilter"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value as CourseType | 'All')}
          className="filter-select"
        >
          {courses.map(course => (
            <option key={course} value={course}>{course}</option>
          ))}
        </select>
      </div>

      <div>
        <h2>Menu Items ({filteredItems.length})</h2>
        {filteredItems.length === 0 ? (
          <p>No menu items match your filter.</p>
        ) : (
          <div className="guest-grid">
            {filteredItems.map(item => (
              <div key={item.id} className="guest-card">
                <h3>{item.name}</h3>
                <p><strong>Course:</strong> {item.course}</p>
                <p className="price-display">${item.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GuestViewScreen;