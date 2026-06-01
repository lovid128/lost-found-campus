export type ItemStatus = 'lost' | 'found' | 'matched';
export type Category = '전자기기' | '지갑/가방' | '의류' | '열쇠' | '신분증/카드' | '기타';
export type Location = '강당' | '은봉관' | '덕관' | '인관' | '제1공학관' | '중앙도서관' | '제2공학관' | '학생행복스퀘어' | '조형관' | '인조잔디구장' | '연지스퀘어' | '기타';
export interface LostItem {
  id: string;
  type: 'lost' | 'found';
  title: string;
  category: Category;
  location: Location;
  description: string;
  contact: string;
  date: string;
  status: ItemStatus;
  matchedWith?: string;
}

export interface SearchFilters {
  keyword: string;
  category: Category | '';
  location: Location | '';
  type: 'lost' | 'found' | '';
  status: ItemStatus | '';
}
