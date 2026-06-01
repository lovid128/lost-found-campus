import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import './ItemDetail.css';

const CATEGORY_ICONS: Record<string, string> = {
  '전자기기': '📱', '지갑/가방': '👜', '의류': '👕',
  '열쇠': '🔑', '신분증/카드': '💳', '기타': '📦',
};

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const items = useStore((s) => s.items);
  const item = items.find((i) => i.id === id);

  if (!item) {
    return (
      <div className="detail-error">
        <h2>항목을 찾을 수 없습니다.</h2>
        <Link to="/items">목록으로 돌아가기</Link>
      </div>
    );
  }

  const matchedItem = item.matchedWith ? items.find((i) => i.id === item.matchedWith) : null;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← 뒤로</button>
      <div className="detail-card">
        <div className="detail-header">
          <span className="detail-icon">{CATEGORY_ICONS[item.category]}</span>
          <div>
            <span className={`badge badge-${item.status}`}>
              {item.status === 'lost' ? '분실' : item.status === 'found' ? '습득' : '매칭완료'}
            </span>
            <h1 className="detail-title">{item.title}</h1>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-field">
            <span className="field-label">카테고리</span>
            <span className="field-value">{item.category}</span>
          </div>
          <div className="detail-field">
            <span className="field-label">장소</span>
            <span className="field-value">📍 {item.location}</span>
          </div>
          <div className="detail-field">
            <span className="field-label">날짜</span>
            <span className="field-value">📅 {item.date}</span>
          </div>
          <div className="detail-field">
            <span className="field-label">연락처</span>
            <span className="field-value">📞 {item.contact}</span>
          </div>
        </div>

        <div className="detail-desc-section">
          <span className="field-label">상세 설명</span>
          <p className="detail-desc">{item.description}</p>
        </div>

        {matchedItem && (
          <div className="matched-notice">
            <span>✅ 매칭된 항목:</span>
            <Link to={`/items/${matchedItem.id}`}>{matchedItem.title}</Link>
          </div>
        )}

        {item.status !== 'matched' && (
          <div className="detail-actions">
            <Link to="/match" className="btn-primary-link">매칭 센터에서 확인하기</Link>
          </div>
        )}
      </div>
    </div>
  );
}
