// v1의 AsyncStorage 래퍼를 localStorage로 이식

const PREFIX = 'xkit2:';

export const getItem = <T>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

export const setItem = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // storage full / private mode — 게임은 메모리 상태로 계속 진행
  }
};

export const removeItem = (key: string): void => {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // ignore
  }
};
