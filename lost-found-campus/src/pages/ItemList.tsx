import { useStore } from '../store/useStore';
import ItemCard from '../components/ItemCard';
import SearchBar from '../components/SearchBar';
import './ItemList.css';

export default function ItemList() {
  const getFilteredItems = useStore((s) => s.getFilteredItems);
  const filtered = getFilteredItems();

  return (
    <div className="item-list-page">
      <div className="page-header">
        <h1>분실/습득 목록</h1>
        <p>총 <strong>{filtered.length}</strong>개의 항목</p>
      </div>
      <SearchBar />
      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🔍</span>
          <p>검색 결과가 없습니다.</p>
          <small>다른 키워드나 필터를 시도해보세요.</small>
        </div>
      ) : (
        <div className="items-grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
