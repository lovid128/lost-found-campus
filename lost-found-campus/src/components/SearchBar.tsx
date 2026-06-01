import { useState, useEffect } from 'react';
import { useStore, CATEGORIES, LOCATIONS } from '../store/useStore';
import { useDebounce } from '../hooks';
import './SearchBar.css';

export default function SearchBar() {
  const { filters, setFilters, resetFilters } = useStore();
  const [localKeyword, setLocalKeyword] = useState(filters.keyword);
  const debouncedKeyword = useDebounce(localKeyword, 350);

  useEffect(() => {
    setFilters({ keyword: debouncedKeyword });
  }, [debouncedKeyword]);

  return (
    <div className="searchbar">
      <div className="search-input-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="분실물 검색..."
          value={localKeyword}
          onChange={(e) => setLocalKeyword(e.target.value)}
          className="search-input"
        />
        {localKeyword && (
          <button className="clear-btn" onClick={() => setLocalKeyword('')}>✕</button>
        )}
      </div>
      <div className="filter-row">
        <select
          value={filters.type}
          onChange={(e) => setFilters({ type: e.target.value as any })}
          className="filter-select"
        >
          <option value="">전체 유형</option>
          <option value="lost">분실물</option>
          <option value="found">습득물</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) => setFilters({ category: e.target.value as any })}
          className="filter-select"
        >
          <option value="">전체 카테고리</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          value={filters.location}
          onChange={(e) => setFilters({ location: e.target.value as any })}
          className="filter-select"
        >
          <option value="">전체 장소</option>
          {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>

        <select
          value={filters.status}
          onChange={(e) => setFilters({ status: e.target.value as any })}
          className="filter-select"
        >
          <option value="">전체 상태</option>
          <option value="lost">미해결</option>
          <option value="found">습득대기</option>
          <option value="matched">매칭완료</option>
        </select>

        <button className="reset-btn" onClick={resetFilters}>초기화</button>
      </div>
    </div>
  );
}
