import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import ItemCard from '../components/ItemCard';
import './Home.css';

export default function Home() {
  const items = useStore((s) => s.items);
  const recent = [...items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const lostCount = items.filter((i) => i.status === 'lost').length;
  const foundCount = items.filter((i) => i.status === 'found').length;
  const matchedCount = items.filter((i) => i.status === 'matched').length;

  return (
    <div className="home">
      {/* 히어로 */}
      <section className="hero">
        <div className="hero-bg-circle c1" />
        <div className="hero-bg-circle c2" />
        <div className="hero-content">
          <p className="hero-eyebrow">인덕대학교 캠퍼스</p>
          <h1 className="hero-title">
            잃어버린 물건,<br />
            <span className="highlight">다시 찾아드립니다</span>
          </h1>
          <p className="hero-sub">
            분실물을 등록하고 습득물과 매칭하세요.<br />
            캠퍼스 내 분실/습득 통합 관리 시스템입니다.
          </p>
          <div className="hero-btns">
            <Link to="/register" className="btn-primary">분실물 등록하기</Link>
            <Link to="/items" className="btn-secondary">전체 목록 보기</Link>
          </div>
        </div>
      </section>

      {/* 통계 */}
      <section className="stats-section">
        <div className="stat-card">
          <span className="stat-num lost-color">{lostCount}</span>
          <span className="stat-label">분실 접수</span>
        </div>
        <div className="stat-card">
          <span className="stat-num found-color">{foundCount}</span>
          <span className="stat-label">습득 보관 중</span>
        </div>
        <div className="stat-card">
          <span className="stat-num matched-color">{matchedCount}</span>
          <span className="stat-label">매칭 완료</span>
        </div>
      </section>

      {/* 최근 등록 */}
      <section className="recent-section">
        <div className="section-header">
          <h2>최근 등록</h2>
          <Link to="/items" className="view-all">전체 보기 →</Link>
        </div>
        <div className="recent-grid">
          {recent.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* 이용 안내 */}
      <section className="guide-section">
        <h2>이용 방법</h2>
        <div className="guide-steps">
          {[
            { num: '01', title: '등록', desc: '분실하거나 습득한 물건을 시스템에 등록합니다.' },
            { num: '02', title: '검색', desc: '키워드, 카테고리, 장소로 관련 물건을 검색합니다.' },
            { num: '03', title: '매칭', desc: 'AI 알고리즘이 분실물과 습득물을 매칭해 드립니다.' },
            { num: '04', title: '수령', desc: '매칭 완료 후 연락처로 연락하여 물건을 찾아가세요.' },
          ].map((s) => (
            <div key={s.num} className="guide-step">
              <span className="step-num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
