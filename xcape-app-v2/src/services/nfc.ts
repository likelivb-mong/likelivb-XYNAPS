// v1의 react-native-nfc-manager 래퍼를 Web NFC(NDEFReader)로 이식.
// Web NFC는 Android Chrome에서만 동작하므로, 미지원 환경에서는
// 태그에 인쇄된 코드를 손으로 입력하는 폴백 UI를 사용한다.

type NDEFReaderLike = {
  scan(options?: { signal?: AbortSignal }): Promise<void>;
  write(message: unknown, options?: { signal?: AbortSignal }): Promise<void>;
  addEventListener(type: string, listener: (event: any) => void): void;
};

declare global {
  interface Window {
    NDEFReader?: new () => NDEFReaderLike;
  }
}

export const isNfcSupported = (): boolean =>
  typeof window !== 'undefined' && 'NDEFReader' in window;

/**
 * NFC 태그 한 개를 읽어 텍스트 페이로드를 돌려준다.
 * v1의 readTag()와 동일한 역할. abort로 스캔 취소.
 */
export const readTag = (signal: AbortSignal): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!isNfcSupported()) {
      reject(new Error('NFC_UNSUPPORTED'));
      return;
    }
    const reader = new window.NDEFReader!();
    reader
      .scan({ signal })
      .then(() => {
        reader.addEventListener('readingerror', () => {
          reject(new Error('NFC_READ_ERROR'));
        });
        reader.addEventListener('reading', (event: any) => {
          try {
            const record = event.message?.records?.[0];
            if (record) {
              const decoder = new TextDecoder(record.encoding || 'utf-8');
              resolve(decoder.decode(record.data));
              return;
            }
            // 페이로드 없는 태그는 시리얼 번호로 폴백
            resolve(event.serialNumber ?? '');
          } catch (e) {
            reject(e);
          }
        });
      })
      .catch(reject);
  });
};

/**
 * 운영자 모드: 태그 ID를 NFC 태그에 기록한다 (v1의 writeTag 이식).
 */
export const writeTag = async (tagId: string): Promise<boolean> => {
  if (!isNfcSupported()) return false;
  try {
    const reader = new window.NDEFReader!();
    await reader.write({ records: [{ recordType: 'text', data: tagId }] });
    return true;
  } catch {
    return false;
  }
};
