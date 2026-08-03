import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ImageSetting {
  scale: number; // 0.5 ~ 3.0
  fit: 'cover' | 'contain' | 'fill';
  offsetX: number; // -100 ~ 100
  offsetY: number; // -100 ~ 100
  frameScaleX?: number; // 0.6 ~ 1.8 (container width scale)
  frameScaleY?: number; // 0.6 ~ 1.8 (container height scale)
  framePadding?: number; // 0 ~ 24px (border padding)
  frameRadius?: number; // 0 ~ 48px (border radius)
  borderWidth?: number; // 0 ~ 8px (border thickness)
  aspectRatio?: string; // '9/16' | '1/1' | '3/4' | '16/9' | 'auto'
}

interface ImageContextType {
  customImages: Record<string, string>;
  imageSettings: Record<string, ImageSetting>;
  saveStatus: 'saved' | 'saving' | 'idle';
  lastSavedTime: string | null;
  isImageLocked: boolean;
  setIsImageLocked: (locked: boolean) => void;
  setImage: (key: string, url: string) => void;
  setImageSetting: (key: string, setting: Partial<ImageSetting>) => void;
  resetImage: (key: string) => void;
  resetAllImages: () => void;
  getImage: (key: string) => string | null;
  getImageSetting: (key: string) => ImageSetting;
  exportImagesBackup: () => void;
  importImagesBackup: (file: File) => Promise<{ success: boolean; count: number; message: string }>;
}

const ImageContext = createContext<ImageContextType | undefined>(undefined);

const STORAGE_KEY = 'saltie_custom_images_v1';
const SETTINGS_STORAGE_KEY = 'saltie_custom_image_settings_v1';
const DB_NAME = 'SaltieSheepImageDB';
const DB_VERSION = 1;

const DEFAULT_SETTING: ImageSetting = {
  scale: 1,
  fit: 'cover',
  offsetX: 0,
  offsetY: 0,
  frameScaleX: 1,
  frameScaleY: 1,
  framePadding: 0,
};

// IndexedDB Helper Functions
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('images')) {
        db.createObjectStore('images');
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings');
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbSaveAll(images: Record<string, string>, settings: Record<string, ImageSetting>) {
  try {
    const db = await openDB();
    const tx = db.transaction(['images', 'settings'], 'readwrite');
    const imgStore = tx.objectStore('images');
    const setStore = tx.objectStore('settings');

    imgStore.clear();
    setStore.clear();

    Object.entries(images).forEach(([key, val]) => {
      imgStore.put(val, key);
    });
    Object.entries(settings).forEach(([key, val]) => {
      setStore.put(val, key);
    });

    return new Promise<void>((resolve) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (e) {
    console.warn('IndexedDB save failed:', e);
  }
}

async function idbLoadAll(): Promise<{ images: Record<string, string>; settings: Record<string, ImageSetting> }> {
  try {
    const db = await openDB();
    const tx = db.transaction(['images', 'settings'], 'readonly');
    const imgStore = tx.objectStore('images');
    const setStore = tx.objectStore('settings');

    const images: Record<string, string> = {};
    const settings: Record<string, ImageSetting> = {};

    return new Promise((resolve) => {
      let doneImg = false;
      let doneSet = false;

      const checkDone = () => {
        if (doneImg && doneSet) resolve({ images, settings });
      };

      const imgReq = imgStore.openCursor();
      imgReq.onsuccess = (e: any) => {
        const cursor = e.target.result;
        if (cursor) {
          images[cursor.key as string] = cursor.value;
          cursor.continue();
        } else {
          doneImg = true;
          checkDone();
        }
      };
      imgReq.onerror = () => {
        doneImg = true;
        checkDone();
      };

      const setReq = setStore.openCursor();
      setReq.onsuccess = (e: any) => {
        const cursor = e.target.result;
        if (cursor) {
          settings[cursor.key as string] = cursor.value;
          cursor.continue();
        } else {
          doneSet = true;
          checkDone();
        }
      };
      setReq.onerror = () => {
        doneSet = true;
        checkDone();
      };
    });
  } catch {
    return { images: {}, settings: {} };
  }
}

async function idbClearAll() {
  try {
    const db = await openDB();
    const tx = db.transaction(['images', 'settings'], 'readwrite');
    tx.objectStore('images').clear();
    tx.objectStore('settings').clear();
  } catch (e) {
    console.warn('IDB clear failed:', e);
  }
}

export const ImageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [imageSettings, setImageSettings] = useState<Record<string, ImageSetting>>({});
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'idle'>('idle');
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);
  const [isImageLocked, setIsImageLocked] = useState<boolean>(true);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Load from IndexedDB / LocalStorage on initial mount
  useEffect(() => {
    let isMounted = true;
    (async () => {
      // 1. Load from IndexedDB
      const idbData = await idbLoadAll();
      let initImages = idbData.images;
      let initSettings = idbData.settings;

      // 2. Fallback / merge from LocalStorage
      try {
        const savedImg = localStorage.getItem(STORAGE_KEY);
        const savedSet = localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (savedImg) {
          const parsed = JSON.parse(savedImg);
          initImages = { ...parsed, ...initImages };
        }
        if (savedSet) {
          const parsed = JSON.parse(savedSet);
          initSettings = { ...parsed, ...initSettings };
        }
      } catch (e) {
        console.warn('LocalStorage read error:', e);
      }

      if (isMounted) {
        setCustomImages(initImages);
        setImageSettings(initSettings);
        if (Object.keys(initImages).length > 0) {
          setLastSavedTime(new Date().toLocaleTimeString());
          setSaveStatus('saved');
        }
        setIsInitialized(true);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save changes to IndexedDB and LocalStorage whenever images or settings change
  useEffect(() => {
    if (!isInitialized) return;

    setSaveStatus('saving');
    const now = new Date().toLocaleTimeString();

    // Save to IndexedDB
    idbSaveAll(customImages, imageSettings).then(() => {
      setSaveStatus('saved');
      setLastSavedTime(now);
    });

    // Save to LocalStorage (best effort with quota safety)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customImages));
    } catch (e) {
      console.warn('LocalStorage quota exceeded, but safely saved in IndexedDB:', e);
    }

    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(imageSettings));
    } catch (e) {
      console.warn('LocalStorage quota exceeded, but safely saved in IndexedDB:', e);
    }
  }, [customImages, imageSettings, isInitialized]);

  const setImage = (key: string, url: string) => {
    setCustomImages((prev) => ({
      ...prev,
      [key]: url,
    }));
  };

  const setImageSetting = (key: string, setting: Partial<ImageSetting>) => {
    setImageSettings((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || DEFAULT_SETTING),
        ...setting,
      },
    }));
  };

  const resetImage = (key: string) => {
    setCustomImages((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setImageSettings((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const resetAllImages = () => {
    setCustomImages({});
    setImageSettings({});
    setLastSavedTime(null);
    setSaveStatus('idle');
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(SETTINGS_STORAGE_KEY);
    } catch (e) {
      console.warn(e);
    }
    idbClearAll();
  };

  const getImage = (key: string) => {
    return customImages[key] || null;
  };

  const getImageSetting = (key: string): ImageSetting => {
    return imageSettings[key] || DEFAULT_SETTING;
  };

  // Export Backup File (.json)
  const exportImagesBackup = () => {
    const dataPayload = {
      app: 'SALTIE_YANCHI_SHEEP',
      version: '1.0',
      exportedAt: new Date().toISOString(),
      customImages,
      imageSettings,
    };
    const jsonStr = JSON.stringify(dataPayload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `saltie_uploaded_images_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import Backup File (.json)
  const importImagesBackup = async (file: File): Promise<{ success: boolean; count: number; message: string }> => {
    try {
      const text = await file.text();
      const data = JSON.parse(text);

      if (!data || typeof data !== 'object') {
        return { success: false, count: 0, message: '无效的备份文件格式！' };
      }

      const importedImages = data.customImages || {};
      const importedSettings = data.imageSettings || {};

      const count = Object.keys(importedImages).length;
      if (count === 0) {
        return { success: false, count: 0, message: '备份文件中未找到保存的羊羊图片！' };
      }

      setCustomImages((prev) => ({ ...prev, ...importedImages }));
      setImageSettings((prev) => ({ ...prev, ...importedSettings }));
      setSaveStatus('saved');
      setLastSavedTime(new Date().toLocaleTimeString());

      return {
        success: true,
        count,
        message: `成功恢复 ${count} 张已保存的羊羊图片与微调设置！`,
      };
    } catch (err) {
      return { success: false, count: 0, message: '解析 JSON 备份文件失败，请检查文件格式！' };
    }
  };

  return (
    <ImageContext.Provider
      value={{
        customImages,
        imageSettings,
        saveStatus,
        lastSavedTime,
        isImageLocked,
        setIsImageLocked,
        setImage,
        setImageSetting,
        resetImage,
        resetAllImages,
        getImage,
        getImageSetting,
        exportImagesBackup,
        importImagesBackup,
      }}
    >
      {children}
    </ImageContext.Provider>
  );
};

export const useImageStore = () => {
  const context = useContext(ImageContext);
  if (!context) {
    throw new Error('useImageStore must be used within an ImageProvider');
  }
  return context;
};
