/**
 * ItemCard - TypeScript 적용 컴포넌트
 * LostItem 타입을 인터페이스로 명시하여 props 타입 안정성 확보
 */
import type { LostItem } from '../types';
import { useNavigate } from 'react-router-dom';
import './ItemCard.css';

interface ItemCardProps {
  item: LostItem;
  compact?: boolean;
  score?: number;
  onMatchClick?: (item: LostItem) => void;
}

const CATEGORY_ICONS: Record<string, string> = {
  '전자기기': '📱', '지갑/가방': '👜', '의류': '👕',
  '열쇠': '🔑', '신분증/카드': '💳', '기타': '📦',
};

const STATUS_LABEL: Record<string, { label: string; cls: string }> = {
  lost: { label: '분실', cls: 'badge-lost' },
  found: { label: '습득', cls: 'badge-found' },
  matched: { label: '매칭완료', cls: 'badge-matched' },
};

export default function ItemCard({ item, compact = false, score, onMatchClick }: ItemCardProps) {
  const navigate = useNavigate();
  const { label, cls } = STATUS_LABEL[item.status];

  return (
    <div
      className={`item-card ${compact ? 'compact' : ''} ${item.status === 'matched' ? 'matched' : ''}`}
      onClick={() => !onMatchClick && navigate(`/items/${item.id}`)}
    >
      <div className="card-header">
        <span className="cat-icon">{CATEGORY_ICONS[item.category]}</span>
        <span className={`badge ${cls}`}>{label}</span>
        {score !== undefined && (
          <span className="match-score">매칭 {score}점</span>
        )}
      </div>
      <h3 className="card-title">{item.title}</h3>
      {!compact && <p className="card-desc">{item.description}</p>}
      <div className="card-meta">
        <span>📍 {item.location}</span>
        <span>📅 {item.date}</span>
      </div>
      {onMatchClick && item.status !== 'matched' && (
        <button
          className="btn-match"
          onClick={(e) => { e.stopPropagation(); onMatchClick(item); }}
        >
          매칭하기
        </button>
      )}
    </div>
  );
}
