/**
 * 전역 상태 관리 (Zustand)
 * 필요성:
 *  - 분실물/습득물 목록은 여러 페이지(목록, 상세, 등록, 매칭)에서 공유되므로
 *    props drilling 없이 어디서든 접근 가능해야 함.
 *  - 검색 필터 상태도 페이지 이동 후 돌아와도 유지되어야 함.
 */
import { create } from 'zustand';
import type { LostItem, SearchFilters, Category, Location } from '../types';

const SAMPLE_DATA: LostItem[] = [
  {
    id: '1',
    type: 'lost',
    title: '검정 삼성 갤럭시 S24',
    category: '전자기기',
    location: '중앙도서관',
    description: '검정색 케이스 착용, 화면에 작은 스크래치 있음. 2층 열람실에서 분실한 것 같습니다.',
    contact: '010-1234-5678',
    date: '2026-05-28',
    status: 'lost',
  },
  {
    id: '2',
    type: 'found',
    title: '지갑 (갈색 가죽)',
    category: '지갑/가방',
    location: '제1공학관',
    description: '갈색 가죽 반지갑. 내부에 학생증과 카드 여러 장 있음.',
    contact: '010-9876-5432',
    date: '2026-05-29',
    status: 'found',
  },
  {
    id: '3',
    type: 'lost',
    title: '에어팟 프로 (2세대)',
    category: '전자기기',
    location: '인관',
    description: '흰색 에어팟 프로 케이스. 케이스에 작은 스티커 부착.',
    contact: '010-5555-6666',
    date: '2026-05-30',
    status: 'lost',
  },
  {
    id: '4',
    type: 'found',
    title: '학생증',
    category: '신분증/카드',
    location: '강당',
    description: '인덕대학교 학생증. 이름 확인 가능하나 개인정보 보호를 위해 공개 안 함.',
    contact: '010-7777-8888',
    date: '2026-05-31',
    status: 'found',
  },
  {
    id: '5',
    type: 'lost',
    title: '파란색 노스페이스 점퍼',
    category: '의류',
    location: '은봉관',
    description: '파란색 노스페이스 패딩. 안주머니에 이름 적혀있음.',
    contact: '010-2222-3333',
    date: '2026-05-27',
    status: 'lost',
  },
  {
    id: '6',
    type: 'found',
    title: '열쇠 묶음 (자동차 키 포함)',
    category: '열쇠',
    location: '조형관',
    description: '현대 자동차 키와 일반 열쇠 2개 묶음. 고양이 키링 달려있음.',
    contact: '010-4444-5555',
    date: '2026-05-30',
    status: 'found',
  },
];

interface StoreState {
  items: LostItem[];
  filters: SearchFilters;
  addItem: (item: Omit<LostItem, 'id' | 'status'>) => void;
  matchItems: (lostId: string, foundId: string) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  getFilteredItems: () => LostItem[];
}

const defaultFilters: SearchFilters = {
  keyword: '',
  category: '',
  location: '',
  type: '',
  status: '',
};

export const useStore = create<StoreState>((set, get) => ({
  items: SAMPLE_DATA,
  filters: defaultFilters,

  addItem: (item) => {
    const newItem: LostItem = {
      ...item,
      id: Date.now().toString(),
      status: item.type === 'lost' ? 'lost' : 'found',
    };
    set((state) => ({ items: [...state.items, newItem] }));
  },

  matchItems: (lostId, foundId) => {
    set((state) => ({
      items: state.items.map((item) => {
        if (item.id === lostId) return { ...item, status: 'matched', matchedWith: foundId };
        if (item.id === foundId) return { ...item, status: 'matched', matchedWith: lostId };
        return item;
      }),
    }));
  },

  setFilters: (filters) => {
    set((state) => ({ filters: { ...state.filters, ...filters } }));
  },

  resetFilters: () => {
    set({ filters: defaultFilters });
  },

  getFilteredItems: () => {
    const { items, filters } = get();
    return items.filter((item) => {
      if (filters.keyword) {
        const kw = filters.keyword.toLowerCase();
        if (
          !item.title.toLowerCase().includes(kw) &&
          !item.description.toLowerCase().includes(kw)
        )
          return false;
      }
      if (filters.category && item.category !== filters.category) return false;
      if (filters.location && item.location !== filters.location) return false;
      if (filters.type && item.type !== filters.type) return false;
      if (filters.status && item.status !== filters.status) return false;
      return true;
    });
  },
}));

export const CATEGORIES: Category[] = ['전자기기', '지갑/가방', '의류', '열쇠', '신분증/카드', '기타'];
export const LOCATIONS: Location[] = ['강당', '은봉관', '덕관', '인관', '제1공학관', '중앙도서관', '제2공학관', '학생행복스퀘어', '조형관', '인조잔디구장', '연지스퀘어', '기타'];
