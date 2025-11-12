import React from 'react';
import { Meal, CourseType } from '../src/types';
import '../../styles/App.css';

interface HomeScreenProps {
  menuItems: Meal[];
}

const HomeScreen: React.FC<HomeScreenProps> = ({ menuItems }) => {
  const calculateAveragePrice = (course: CourseType): number => {
    const courseItems = menuItems.filter(item => item.course === course);
    if (courseItems.length === 0) return 0;
    
    const total = courseItems.reduce((sum, item) => sum + item.price, 0);
    return total / courseItems.length;
  };

  const courses: CourseType[] = ['Starter', 'Main', 'Dessert'];

  return (
    <div>
      <h1>Restaurant Menu</h1>
      
      <div className="average-prices">
        <h2>Average Prices by Course</h2>
        {courses.map(course => (
          <div key={course} className="price-item">
            <strong>{course}:</strong> ${calculateAveragePrice(course).toFixed(2)}
          </div>
        ))}
      </div>

      <div>
        <h2>Complete Menu</h2>
        {menuItems.length === 0 ? (
          <p>No menu items available. Add some items in the Manage Menu section.</p>
        ) : (
          <div className="menu-grid">
            {menuItems.map(item => (
              <div key={item.id} className="menu-card">
                <h3>{item.name}</h3>
                <p><strong>Course:</strong> {item.course}</p>
                <p><strong>Price:</strong> ${item.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;