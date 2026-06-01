import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore, CATEGORIES, LOCATIONS } from '../store/useStore';
import { useLocalStorage } from '../hooks';
import type { LostItem } from '../types';
import './Register.css';

type FormData = Omit<LostItem, 'id' | 'status' | 'matchedWith'>;

const EMPTY_FORM: FormData = {
  type: 'lost',
  title: '',
  category: '전자기기',
  location: '중앙도서관',
  description: '',
  contact: '',
  date: new Date().toISOString().split('T')[0],
};

export default function Register() {
  const navigate = useNavigate();
  const addItem = useStore((s) => s.addItem);

  // useLocalStorage 훅: 폼 임시 저장 (페이지 이탈 후 복귀해도 유지)
  const [savedForm, setSavedForm, clearSaved] = useLocalStorage<FormData>(
    'register_draft',
    EMPTY_FORM
  );
  const [form, setForm] = useState<FormData>(savedForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const update = (field: keyof FormData, value: string) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    setSavedForm(updated);
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }));
  };

  const validate = (): boolean => {
    const e: typeof errors = {};
    if (!form.title.trim()) e.title = '제목을 입력해주세요.';
    if (!form.description.trim()) e.description = '설명을 입력해주세요.';
    if (!form.contact.trim()) e.contact = '연락처를 입력해주세요.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    addItem(form);
    clearSaved();
    setSubmitted(true);
    setTimeout(() => navigate('/items'), 1500);
  };

  if (submitted) {
    return (
      <div className="register-page">
        <div className="success-card">
          <span className="success-icon">✅</span>
          <h2>등록 완료!</h2>
          <p>잠시 후 목록 페이지로 이동합니다...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <h1>분실/습득물 등록</h1>
          <p>정확한 정보를 입력하면 더 빠르게 매칭됩니다.</p>
          {savedForm.title && (
            <div className="draft-notice">
              💾 임시 저장된 내용이 불러와졌습니다.
            </div>
          )}
        </div>

        <div className="form-card">
          {/* 유형 선택 */}
          <div className="form-group">
            <label className="form-label">유형 *</label>
            <div className="type-toggle">
              {(['lost', 'found'] as const).map((t) => (
                <button
                  key={t}
                  className={`type-btn ${form.type === t ? 'active-' + t : ''}`}
                  onClick={() => update('type', t)}
                >
                  {t === 'lost' ? '🔴 분실물' : '🟢 습득물'}
                </button>
              ))}
            </div>
          </div>

          {/* 제목 */}
          <div className="form-group">
            <label className="form-label">물건 이름 *</label>
            <input
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="예: 검정색 갤럭시 S24"
              value={form.title}
              onChange={(e) => update('title', e.target.value)}
            />
            {errors.title && <span className="error-msg">{errors.title}</span>}
          </div>

          <div className="form-row">
            {/* 카테고리 */}
            <div className="form-group">
              <label className="form-label">카테고리 *</label>
              <select
                className="form-select"
                value={form.category}
                onChange={(e) => update('category', e.target.value)}
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* 장소 */}
            <div className="form-group">
              <label className="form-label">장소 *</label>
              <select
                className="form-select"
                value={form.location}
                onChange={(e) => update('location', e.target.value)}
              >
                {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          {/* 날짜 */}
          <div className="form-group">
            <label className="form-label">날짜 *</label>
            <input
              type="date"
              className="form-input"
              value={form.date}
              onChange={(e) => update('date', e.target.value)}
            />
          </div>

          {/* 설명 */}
          <div className="form-group">
            <label className="form-label">상세 설명 *</label>
            <textarea
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              placeholder="색상, 특징, 분실/발견 상황 등을 자세히 적어주세요."
              rows={4}
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
            />
            {errors.description && <span className="error-msg">{errors.description}</span>}
          </div>

          {/* 연락처 */}
          <div className="form-group">
            <label className="form-label">연락처 *</label>
            <input
              className={`form-input ${errors.contact ? 'error' : ''}`}
              placeholder="010-0000-0000"
              value={form.contact}
              onChange={(e) => update('contact', e.target.value)}
            />
            {errors.contact && <span className="error-msg">{errors.contact}</span>}
          </div>

          <div className="form-actions">
            <button
              className="btn-cancel"
              onClick={() => { clearSaved(); setForm(EMPTY_FORM); }}
            >
              초기화
            </button>
            <button className="btn-submit" onClick={handleSubmit}>
              등록하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
