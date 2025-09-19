import React, { useState, useMemo } from 'react';

const names = [
  'Alice', 'Bob', 'Charlie', 'David',
  'Eve', 'Frank', 'Grace', 'Heidi',
  'Ivan', 'Judy', 'Mallory', 'Niaj',
  'Olivia', 'Peggy', 'Sybil', 'Trent',
];

function FilteredList() {
  const [filter, setFilter] = useState('');

  const filteredNames = useMemo(() => {
    console.log('Filtering...');
    return names.filter((name) =>
      name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter]);

  return (
    <div>
      <h2>Filter Names</h2>
      <input
        type="text"
        placeholder="Search..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <ul>
        {filteredNames.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default FilteredList;
