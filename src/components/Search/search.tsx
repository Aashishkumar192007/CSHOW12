import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const SearchPopup: React.FC = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (query.trim()) {
      navigate(`/search-result?query=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div id="search1">
      <button type="button" className="close">×</button>
      <form onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Type Keyword(s) here"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-primary"
          style={{ marginTop: '30px' }}
        >
          Search
        </button>
      </form>
    </div>
  );
};
