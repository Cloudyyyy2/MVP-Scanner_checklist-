'use client';

export default function Checklist({ items, onToggle, onDelete, onEdit }) {
    if (!items || items.length === 0) {
        return <p className="empty-state">No items yet. Scan a list!</p>;
    }

    return (
        <ul className="checklist-items">
            {items.map((item, index) => (
                <li key={index} className={`checklist-item ${item.completed ? 'completed' : ''}`}>
                    <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => onToggle(index)}
                    />
                    <span onClick={() => {
                        const newText = prompt("Edit item:", item.text);
                        if (newText) onEdit(index, newText);
                    }}>
                        {item.text}
                    </span>
                    <button className="delete-btn" onClick={() => onDelete(index)}>&times;</button>
                </li>
            ))}
        </ul>
    );
}
