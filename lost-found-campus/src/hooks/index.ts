/**
 * 커스텀 훅 모음
 *
 * 1. useDebounce: 검색 키워드 입력 시 매 keystroke마다 필터링하지 않고
 *    일정 시간 후에 처리 → 성능 최적화
 *
 * 2. useLocalStorage: 등록 폼 임시 저장. 페이지를 벗어났다 돌아와도
 *    입력 내용이 유지됨
 *
 * 3. useMatchScore: 분실물-습득물 간 유사도 점수 계산.
 *    카테고리·장소·날짜 기반으로 매칭 점수를 메모이제이션하여
 *    불필요한 재계산 방지 (useMemo 내부 사용)
 */
import { useState, useEffect, useMemo } from 'react';
import type { LostItem } from '../types';

// Hook 1: 디바운스 훅
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debounced, setDebounced] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

// Hook 2: 로컬 스토리지 훅
export function useLocalStorage<T>(key: string, initial: T): [T, (val: T) => void, () => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });

  const set = (val: T) => {
    setValue(val);
    localStorage.setItem(key, JSON.stringify(val));
  };

  const clear = () => {
    setValue(initial);
    localStorage.removeItem(key);
  };

  return [value, set, clear];
}

// Hook 3: 매칭 점수 계산 훅
export function useMatchScore(lostItem: LostItem | null, candidates: LostItem[]) {
  return useMemo(() => {
    if (!lostItem) return [];
    return candidates
      .filter((c) => c.type !== lostItem.type && c.status !== 'matched')
      .map((c) => {
        let score = 0;
        if (c.category === lostItem.category) score += 40;
        if (c.location === lostItem.location) score += 30;
        // 날짜 근접도 (7일 이내 +20, 14일 이내 +10)
        const daysDiff = Math.abs(
          (new Date(c.date).getTime() - new Date(lostItem.date).getTime()) / 86400000
        );
        if (daysDiff <= 7) score += 20;
        else if (daysDiff <= 14) score += 10;
        // 키워드 공통
        const lostWords = lostItem.title.toLowerCase().split(/\s+/);
        const foundWords = c.title.toLowerCase().split(/\s+/);
        const common = lostWords.filter((w) => foundWords.some((fw) => fw.includes(w) || w.includes(fw)));
        score += Math.min(common.length * 5, 10);
        return { item: c, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [lostItem, candidates]);
}
