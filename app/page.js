'use client';
import { useState, useEffect } from 'react';
import CameraInterface from '../components/CameraInterface';
import Checklist from '../components/Checklist';

export default function Home() {
  const [items, setItems] = useState([]);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  // Load items
  useEffect(() => {
    const saved = localStorage.getItem('smart-checklist');
    if (saved) {
      setItems(JSON.parse(saved));
    }

    setIsOnline(navigator.onLine);
    window.addEventListener('online', () => setIsOnline(true));
    window.addEventListener('offline', () => setIsOnline(false));
  }, []);

  // Save items
  useEffect(() => {
    localStorage.setItem('smart-checklist', JSON.stringify(items));
  }, [items]);

  const handleScanResult = (text) => {
    const lines = text.split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 2);

    if (lines.length > 0) {
      setItems(prev => [...prev, ...lines.map(t => ({ text: t, completed: false }))]);
    } else {
      alert("No text found!");
    }
  };

  const toggleItem = (index) => {
    setItems(prev => prev.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteItem = (index) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const editItem = (index, newText) => {
    setItems(prev => prev.map((item, i) =>
      i === index ? { ...item, text: newText } : item
    ));
  };

  const clearAll = () => {
    if (confirm("Clear all items?")) setItems([]);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Checklist Scanner</h1>
        <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? 'Online' : 'Offline'}
        </div>
      </header>

      <main>
        {isCameraOpen ? (
          <CameraInterface
            onScan={handleScanResult}
            onClose={() => setIsCameraOpen(false)}
          />
        ) : (
          <section id="list-section">
            <div className="list-controls">
              <button onClick={() => setIsCameraOpen(true)} className="btn primary">Scan New List</button>
              <button onClick={clearAll} className="btn danger">Clear All</button>
            </div>

            <Checklist
              items={items}
              onToggle={toggleItem}
              onDelete={deleteItem}
              onEdit={editItem}
            />
          </section>
        )}
      </main>
    </div>
  );
}
