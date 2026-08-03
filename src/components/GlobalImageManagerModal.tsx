import React, { useRef, useState } from 'react';
import { Camera, X, Upload, RotateCcw, Image as ImageIcon, Check, Download, HardDrive, Sparkles, Lock, Unlock } from 'lucide-react';
import { useImageStore } from '../context/ImageContext';
import { sounds } from '../utils/audio';

interface GlobalImageManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHEEP_IMAGE_SLOTS = [
  { key: 'hero', name: '主页 Hero 品牌海报立绘', section: '主视觉' },
  { key: 'blueprint_front', name: 'IP 三视图 · 正面图', section: '角色设计' },
  { key: 'blueprint_side', name: 'IP 三视图 · 侧面图', section: '角色设计' },
  { key: 'blueprint_back', name: 'IP 三视图 · 背面图', section: '角色设计' },
  { key: 'expression_happy-wink', name: '表情包 · 眨眼咧嘴笑', section: '6大表情包' },
  { key: 'expression_curious', name: '表情包 · 歪头好奇探索', section: '6大表情包' },
  { key: 'expression_shy-blush', name: '表情包 · 害羞腮红挂泪', section: '6大表情包' },
  { key: 'expression_surprised', name: '表情包 · 惊讶睁大瞳孔', section: '6大表情包' },
  { key: 'expression_munching', name: '表情包 · 嚼甘草鼓腮帮', section: '6大表情包' },
  { key: 'expression_love-wink', name: '表情包 · 治愈爱心眨眼', section: '6大表情包' },
  { key: 'season_spring', name: '四季手办 · 春·草木萌发', section: '四季盲盒' },
  { key: 'season_summer', name: '四季手办 · 夏·红柳盛夏', section: '四季盲盒' },
  { key: 'season_autumn', name: '四季手办 · 秋·金色收获', section: '四季盲盒' },
  { key: 'season_winter', name: '四季手办 · 冬·贺兰积雪', section: '四季盲盒' },
  { key: 'pasture_sheep', name: '互动牧场 · 养羊互动主角', section: '牧场游戏' },
  { key: 'merch_thermos', name: '周边文创 · 采药保温杯标志', section: '周边文创' },
  { key: 'vi_primary_logo', name: 'VI 规范 · 主标志形象', section: 'VI 系统' },
];

export const GlobalImageManagerModal: React.FC<GlobalImageManagerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    customImages,
    setImage,
    resetImage,
    resetAllImages,
    getImage,
    saveStatus,
    lastSavedTime,
    exportImagesBackup,
    importImagesBackup,
    isImageLocked,
    setIsImageLocked,
  } = useImageStore();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const backupInputRef = useRef<HTMLInputElement | null>(null);
  const [activeUploadKey, setActiveUploadKey] = useState<string | null>(null);
  const [importNotice, setImportNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectFile = (key: string) => {
    setActiveUploadKey(key);
    sounds.playPop();
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeUploadKey) {
      if (file.size > 15 * 1024 * 1024) {
        alert('文件过大，请选择小于 15MB 的图片！');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          sounds.playChime();
          setImage(activeUploadKey, result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      sounds.playChime();
      const res = await importImagesBackup(file);
      setImportNotice(res.message);
      setTimeout(() => setImportNotice(null), 4000);
    }
  };

  const uploadedCount = Object.keys(customImages).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      {/* Hidden File Input for Image Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Hidden File Input for Backup Import */}
      <input
        type="file"
        ref={backupInputRef}
        onChange={handleImportBackup}
        accept=".json,application/json"
        className="hidden"
      />

      <div
        className="bg-[#FCFAF7] rounded-3xl border-2 border-[#E0A843] max-w-3xl w-full max-h-[88vh] overflow-hidden flex flex-col shadow-2xl text-[#3D3228]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#8C6044] text-white p-5 flex items-center justify-between border-b border-[#E0A843]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-white/10 rounded-xl">
              <Camera className="w-5 h-5 text-[#E0A843]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg tracking-wide">
                羊羊图片管理与强力本地保存中心
              </h3>
              <p className="text-xs text-amber-200/90 font-sans">
                支持高精图片无损存入本地数据库 (IndexedDB)，重新打开或刷新网页永久保存
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 bg-gradient-to-b from-[#FCFAF7] to-[#F6F2EB]">
          
          {/* Storage Banner & Persistence Controls */}
          <div className="bg-white rounded-2xl p-4 border-2 border-[#E0A843]/60 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#8C6044] font-bold">
                <HardDrive className="w-4 h-4 text-emerald-600" />
                <span>存储引擎: 本地 IndexedDB 数据库</span>
                <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-[10px] font-mono border border-green-300 flex items-center gap-1">
                  <Check className="w-3 h-3 text-green-600" />
                  {saveStatus === 'saving' ? '正在同步保存中...' : `已自动持久化存储 (${uploadedCount} 张图片)`}
                </span>
                {lastSavedTime && (
                  <span className="text-[10px] text-[#6B5C4D]">最近保存时间: {lastSavedTime}</span>
                )}
              </div>

              {/* Backup & Export & Lock Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    sounds.playPop();
                    setIsImageLocked(!isImageLocked);
                  }}
                  className={`px-3 py-1.5 font-bold rounded-xl text-xs flex items-center gap-1 transition-all cursor-pointer shadow-xs ${
                    isImageLocked
                      ? 'bg-[#3D3228] text-amber-300 border border-amber-500/50'
                      : 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
                  }`}
                  title={isImageLocked ? '全站图片目前处于锁定状态（不可编辑）。点击解除锁定。' : '全站图片目前处于可编辑状态。点击加锁保护。'}
                >
                  {isImageLocked ? (
                    <>
                      <Lock className="w-3.5 h-3.5 text-amber-400" />
                      <span>图片已锁定 (只读)</span>
                    </>
                  ) : (
                    <>
                      <Unlock className="w-3.5 h-3.5 text-amber-700" />
                      <span>解锁允许更改</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    sounds.playPop();
                    exportImagesBackup();
                  }}
                  disabled={uploadedCount === 0}
                  className="px-3 py-1.5 bg-[#8C6044] hover:bg-[#724B33] text-white font-bold rounded-xl text-xs flex items-center gap-1 transition-all cursor-pointer shadow-xs disabled:opacity-40"
                  title="导出所有已添加图片的 JSON 备份文件"
                >
                  <Download className="w-3.5 h-3.5 text-[#E0A843]" />
                  <span>导出备份 (.json)</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playPop();
                    backupInputRef.current?.click();
                  }}
                  className="px-3 py-1.5 bg-[#F6F2EB] hover:bg-[#E8E1D5] text-[#8C6044] font-bold rounded-xl text-xs flex items-center gap-1 border border-[#E8E1D5] transition-all cursor-pointer"
                  title="导入以前备份的图片文件"
                >
                  <Upload className="w-3.5 h-3.5 text-[#8C6044]" />
                  <span>导入备份</span>
                </button>

                {uploadedCount > 0 && (
                  <button
                    onClick={() => {
                      sounds.playPop();
                      if (confirm('确定要清空所有自定义上传的羊羊图片并恢复初始默认原画吗？')) {
                        resetAllImages();
                      }
                    }}
                    className="px-3 py-1.5 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors shrink-0 flex items-center gap-1 cursor-pointer text-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>全部还原</span>
                  </button>
                )}
              </div>
            </div>

            {importNotice && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold rounded-xl animate-fade-in flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>{importNotice}</span>
              </div>
            )}
          </div>

          {/* Slots Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SHEEP_IMAGE_SLOTS.map((slot) => {
              const currentCustomUrl = getImage(slot.key);
              return (
                <div
                  key={slot.key}
                  className="bg-white rounded-2xl p-4 border border-[#E8E1D5] shadow-xs flex items-center justify-between gap-3 hover:border-[#E0A843] transition-all"
                >
                  {/* Thumbnail */}
                  <div className="w-16 h-16 rounded-xl bg-[#F6F2EB] border border-[#E8E1D5] overflow-hidden shrink-0 flex items-center justify-center relative">
                    {currentCustomUrl ? (
                      <img src={currentCustomUrl} alt={slot.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl select-none">🐑</span>
                    )}
                    {currentCustomUrl && (
                      <span className="absolute bottom-0 inset-x-0 bg-green-700 text-white text-[9px] font-bold text-center py-0.5 flex items-center justify-center gap-0.5">
                        <Check className="w-2.5 h-2.5" /> 已保存
                      </span>
                    )}
                  </div>

                  {/* Slot Details */}
                  <div className="flex-1 min-w-0 text-left">
                    <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-[#8C6044]/10 text-[#8C6044]">
                      {slot.section}
                    </span>
                    <h4 className="font-serif font-bold text-xs text-[#3D3228] truncate mt-1">
                      {slot.name}
                    </h4>
                    <p className="text-[10px] text-[#6B5C4D]">Key: {slot.key}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      onClick={() => handleSelectFile(slot.key)}
                      className="px-2.5 py-1 bg-[#8C6044] hover:bg-[#724B33] text-white text-xs font-bold rounded-lg flex items-center gap-1 transition-colors cursor-pointer shadow-xs"
                    >
                      <Upload className="w-3 h-3 text-[#E0A843]" />
                      <span>{currentCustomUrl ? '重新替换' : '上传图片'}</span>
                    </button>

                    {currentCustomUrl && (
                      <button
                        onClick={() => {
                          sounds.playPop();
                          resetImage(slot.key);
                        }}
                        className="px-2.5 py-1 bg-[#F6F2EB] hover:bg-red-100 text-red-600 text-[11px] font-medium rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>重置</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F6F2EB] border-t border-[#E8E1D5] flex items-center justify-between text-xs">
          <span className="text-[#6B5C4D]">
            ✨ 所有新上传的图片均已实时持久化保存至本地 IndexedDB 存储
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#8C6044] text-white font-bold rounded-xl hover:bg-[#724B33] transition-colors cursor-pointer"
          >
            完成并关闭
          </button>
        </div>
      </div>
    </div>
  );
};
