import { useState } from 'react';
import { useStore } from '../store/useStore';
import { useMatchScore } from '../hooks';
import ItemCard from '../components/ItemCard';
import type { LostItem } from '../types';
import './Match.css';

export default function Match() {
  const { items, matchItems } = useStore();
  const [selected, setSelected] = useState<LostItem | null>(null);
  const [matchedPair, setMatchedPair] = useState<{ lost: string; found: string } | null>(null);

  const lostItems = items.filter((i) => i.type === 'lost' && i.status !== 'matched');
  const candidates = items.filter((i) => i.status !== 'matched');

  // useMatchScore 훅: 선택된 분실물에 대한 습득물 매칭 점수 계산
  const matchResults = useMatchScore(selected, candidates);

  const handleMatch = (foundItem: LostItem) => {
    if (!selected) return;
    matchItems(selected.id, foundItem.id);
    setMatchedPair({ lost: selected.title, found: foundItem.title });
    setSelected(null);
  };

  return (
    <div className="match-page">
      <div className="match-header">
        <h1>매칭 센터</h1>
        <p>분실물을 선택하면 AI가 유사한 습득물을 점수순으로 추천해 드립니다.</p>
      </div>

      {matchedPair && (
        <div className="match-success">
          ✅ <strong>{matchedPair.lost}</strong>와 <strong>{matchedPair.found}</strong>이 매칭되었습니다!
          <button onClick={() => setMatchedPair(null)}>✕</button>
        </div>
      )}

      <div className="match-layout">
        {/* 왼쪽: 분실물 선택 */}
        <div className="match-panel">
          <h2 className="panel-title">
            <span className="dot lost-dot" />
            분실물 목록
            <span className="panel-count">{lostItems.length}개</span>
          </h2>
          {lostItems.length === 0 ? (
            <p className="panel-empty">미해결 분실물이 없습니다.</p>
          ) : (
            <div className="panel-list">
              {lostItems.map((item) => (
                <div
                  key={item.id}
                  className={`select-card ${selected?.id === item.id ? 'selected' : ''}`}
                  onClick={() => setSelected(item.id === selected?.id ? null : item)}
                >
                  <ItemCard item={item} compact />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 오른쪽: 추천 습득물 */}
        <div className="match-panel">
          <h2 className="panel-title">
            <span className="dot found-dot" />
            추천 습득물
            {selected && <span className="panel-count">{matchResults.length}개</span>}
          </h2>

          {!selected ? (
            <div className="panel-hint">
              <span className="hint-icon">👈</span>
              <p>왼쪽에서 분실물을 선택하면<br />유사도 순으로 습득물을 추천해드립니다.</p>
            </div>
          ) : matchResults.length === 0 ? (
            <p className="panel-empty">매칭 가능한 습득물이 없습니다.</p>
          ) : (
            <div className="panel-list">
              {matchResults.map(({ item, score }) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  compact
                  score={score}
                  onMatchClick={handleMatch}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 매칭 완료 섹션 */}
      <div className="matched-section">
        <h2>매칭 완료 목록</h2>
        {items.filter((i) => i.status === 'matched').length === 0 ? (
          <p className="panel-empty">아직 매칭된 항목이 없습니다.</p>
        ) : (
          <div className="matched-grid">
            {items
              .filter((i) => i.status === 'matched' && i.type === 'lost')
              .map((lost) => {
                const found = items.find((i) => i.id === lost.matchedWith);
                return (
                  <div key={lost.id} className="matched-pair-card">
                    <div className="pair-item">
                      <span className="pair-label lost-label">분실</span>
                      <span>{lost.title}</span>
                    </div>
                    <span className="pair-arrow">↔</span>
                    <div className="pair-item">
                      <span className="pair-label found-label">습득</span>
                      <span>{found?.title ?? '?'}</span>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
