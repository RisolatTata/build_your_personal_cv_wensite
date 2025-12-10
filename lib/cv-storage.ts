import { CVData, defaultCVData } from '@/types/cv';

const CV_STORAGE_KEY = 'personal-cv-data';

export const saveCVData = (data: CVData): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(data));
  }
};

export const loadCVData = (): CVData => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(CV_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (error) {
        console.error('Error parsing CV data:', error);
        return defaultCVData;
      }
    }
  }
  return defaultCVData;
};

export const clearCVData = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(CV_STORAGE_KEY);
  }
};
