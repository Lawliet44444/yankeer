import React, { useRef, useState } from 'react';
import { Camera, Upload, Link, RotateCcw, Check, Image as ImageIcon, Sliders, ZoomIn, ZoomOut, Maximize, RefreshCw, Move } from 'lucide-react';
import { useImageStore } from '../context/ImageContext';
import { sounds } from '../utils/audio';

interface EditableSheepPhotoProps {
  imageKey: string;
  className?: string;
  children?: React.ReactNode;
  alt?: string;
  badgeText?: string;
  roundedClassName?: string;
  aspectRatioClassName?: string;
  showHoverControls?: boolean;
}

export const EditableSheepPhoto: React.FC<EditableSheepPhotoProps> = ({
  imageKey,
  className = '',
  children,
  alt = '盐可儿照片',
  badgeText,
  roundedClassName = 'rounded-3xl',
  aspectRatioClassName = '',
  showHoverControls = false,
}) => {
  const { getImage, setImage, resetImage, getImageSetting, setImageSetting, isImageLocked } = useImageStore();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showUrlModal, setShowUrlModal] = useState(false);
  const [showScaleModal, setShowScaleModal] = useState(false);
  const [inputUrl, setInputUrl] = useState('');

  const customUrl = getImage(imageKey);
  const setting = getImageSetting(imageKey);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('文件过大，请上传小于 10MB 的图片！');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          sounds.playChime();
          setImage(imageKey, result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTriggerUpload = (e: React.MouseEvent) => {
    e.stopPropagation();
    sounds.playPop();
    fileInputRef.current?.click();
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      sounds.playChime();
      setImage(imageKey, inputUrl.trim());
      setInputUrl('');
      setShowUrlModal(false);
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    sounds.playPop();
    resetImage(imageKey);
  };

  const handleQuickZoom = (e: React.MouseEvent, delta: number) => {
    e.stopPropagation();
    sounds.playPop();
    const newScale = Math.min(Math.max(0.4, Number((setting.scale + delta).toFixed(2))), 3.0);
    setImageSetting(imageKey, { scale: newScale });
  };

  return (
    <div
      style={{
        aspectRatio: setting.aspectRatio && setting.aspectRatio !== 'auto' ? setting.aspectRatio : undefined,
        transform: (setting.frameScaleX && setting.frameScaleX !== 1) || (setting.frameScaleY && setting.frameScaleY !== 1)
          ? `scale(${setting.frameScaleX || 1}, ${setting.frameScaleY || 1})`
          : undefined,
        transformOrigin: 'center center',
        padding: setting.framePadding !== undefined ? `${setting.framePadding}px` : undefined,
        borderRadius: setting.frameRadius !== undefined ? `${setting.frameRadius}px` : undefined,
        borderWidth: setting.borderWidth !== undefined ? `${setting.borderWidth}px` : undefined,
      }}
      className={`relative group overflow-hidden ${roundedClassName} ${aspectRatioClassName} ${className} transition-all duration-200`}
    >
      {/* File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Render Main Image or Fallback Children */}
      {customUrl ? (
        <div className="w-full h-full overflow-hidden flex items-center justify-center bg-black/5 relative">
          <img
            src={customUrl}
            alt={alt}
            style={{
              objectFit: setting.fit || 'cover',
              transform: `scale(${setting.scale || 1}) translate(${setting.offsetX || 0}%, ${setting.offsetY || 0}%)`,
              transformOrigin: 'center center',
            }}
            className="w-full h-full transition-transform duration-200"
          />
        </div>
      ) : (
        <div
          style={{
            transform: setting.scale !== 1 || setting.offsetX !== 0 || setting.offsetY !== 0
              ? `scale(${setting.scale}) translate(${setting.offsetX}%, ${setting.offsetY}%)`
              : undefined,
            transformOrigin: 'center center',
          }}
          className="w-full h-full transition-transform duration-200"
        >
          {children}
        </div>
      )}


      {/* Optional Badge Text */}
      {badgeText && !customUrl && (
        <div className="absolute top-2 right-2 z-10 bg-[#3D3228]/80 text-[#FCFAF7] text-[10px] font-serif font-bold px-2.5 py-0.5 rounded-full backdrop-blur-xs shadow-xs">
          {badgeText}
        </div>
      )}

      {/* Quick Zoom Badge Control if Scale Modified */}
      {setting.scale !== 1 && (
        <div className="absolute bottom-2 left-2 z-20 bg-[#8C6044]/90 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full backdrop-blur-md shadow-xs pointer-events-none">
          🔍 {Math.round(setting.scale * 100)}%
        </div>
      )}

      {/* Hover Control Overlay Button */}
      {!isImageLocked && showHoverControls && (
        <div className="absolute inset-0 z-20 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2 text-white text-center backdrop-blur-[2px]">
          
          {/* Main Action Upload */}
          <div
            className="flex items-center gap-1.5 bg-[#8C6044] hover:bg-[#724B33] text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg cursor-pointer transform hover:scale-105 transition-all"
            onClick={handleTriggerUpload}
          >
            <Camera className="w-4 h-4 text-[#E0A843]" />
            <span>上传/替换羊羊照片</span>
          </div>

          {/* Quick Zoom Bar */}
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full text-xs text-white">
            <button
              onClick={(e) => handleQuickZoom(e, -0.15)}
              className="p-1 hover:bg-white/20 rounded-full cursor-pointer text-amber-200"
              title="缩小图片"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>

            <span
              onClick={(e) => {
                e.stopPropagation();
                sounds.playPop();
                setShowScaleModal(true);
              }}
              className="px-1.5 py-0.5 text-[11px] font-mono font-bold text-amber-300 hover:underline cursor-pointer"
              title="点击精细调节缩放与平移"
            >
              {Math.round((setting.scale || 1) * 100)}%
            </span>

            <button
              onClick={(e) => handleQuickZoom(e, 0.15)}
              className="p-1 hover:bg-white/20 rounded-full cursor-pointer text-amber-200"
              title="放大图片"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sub Actions */}
          <div className="flex items-center gap-2 mt-0.5 text-[11px]">
            <button
              onClick={(e) => {
                e.stopPropagation();
                sounds.playPop();
                setShowScaleModal(true);
              }}
              className="text-amber-200 hover:underline flex items-center gap-1 cursor-pointer bg-black/40 px-2 py-0.5 rounded"
            >
              <Sliders className="w-3 h-3 text-[#E0A843]" />
              <span>调节尺寸与排版</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                sounds.playPop();
                setShowUrlModal(true);
              }}
              className="text-amber-200 hover:underline flex items-center gap-1 cursor-pointer bg-black/40 px-2 py-0.5 rounded"
            >
              <Link className="w-3 h-3" />
              <span>网址</span>
            </button>

            {(customUrl || setting.scale !== 1 || setting.fit !== 'cover') && (
              <button
                onClick={handleReset}
                className="text-red-300 hover:underline flex items-center gap-1 cursor-pointer bg-black/40 px-2 py-0.5 rounded"
              >
                <RotateCcw className="w-3 h-3" />
                <span>重置</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Fine-Tuning Scale & Offset Modal */}
      {showScaleModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs text-[#3D3228]"
          onClick={(e) => {
            e.stopPropagation();
            setShowScaleModal(false);
          }}
        >
          <div
            className="bg-[#FCFAF7] rounded-3xl p-6 max-w-md w-full border-2 border-[#E0A843] shadow-2xl text-left space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-3">
              <h4 className="font-serif font-bold text-sm text-[#3D3228] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#E0A843]" />
                <span>调节图片边框尺寸与平移排版</span>
              </h4>
              <button
                onClick={() => setShowScaleModal(false)}
                className="text-xs text-[#6B5C4D] hover:text-[#3D3228] font-bold p-1 rounded-full hover:bg-black/5"
              >
                ✕
              </button>
            </div>

            {/* SECTION 1: Frame Container Dimensions & Border */}
            <div className="bg-[#F6F2EB] p-3.5 rounded-2xl border border-[#E8E1D5] space-y-3">
              <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-2">
                <div className="text-xs font-serif font-bold text-[#8C6044] tracking-wide flex items-center gap-1.5">
                  <Maximize className="w-3.5 h-3.5 text-[#E0A843]" />
                  <span>1. 调整外层边框容器大小与格式</span>
                </div>
                <div className="flex gap-1 text-[10px]">
                  <button
                    type="button"
                    onClick={() => setImageSetting(imageKey, { frameScaleX: 1.3, frameScaleY: 1.15, framePadding: 0 })}
                    className="px-2 py-0.5 bg-[#E0A843] text-white font-bold rounded-lg hover:bg-[#c89234] transition-colors cursor-pointer"
                  >
                    拉满边框
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageSetting(imageKey, { frameScaleX: 1, frameScaleY: 1, framePadding: 0 })}
                    className="px-2 py-0.5 bg-white text-[#6B5C4D] border border-[#E8E1D5] rounded-lg hover:bg-[#F6F2EB] cursor-pointer"
                  >
                    重置边框
                  </button>
                </div>
              </div>

              {/* Aspect Ratio Presets */}
              <div className="space-y-1.5 pt-1 border-t border-[#E8E1D5]">
                <label className="text-[11px] font-bold text-[#3D3228] block">📱 边框宽高比例 (Aspect Ratio):</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: '9/16', label: '9:16 海报' },
                    { id: '3/4', label: '3:4 贴画' },
                    { id: '1/1', label: '1:1 正方' },
                    { id: '16/9', label: '16:9 横屏' },
                  ].map((aspect) => (
                    <button
                      key={aspect.id}
                      type="button"
                      onClick={() => setImageSetting(imageKey, { aspectRatio: aspect.id })}
                      className={`py-1 px-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer text-center ${
                        setting.aspectRatio === aspect.id
                          ? 'bg-[#8C6044] text-white border-[#8C6044]'
                          : 'bg-white text-[#6B5C4D] border-[#E8E1D5] hover:border-[#8C6044]'
                      }`}
                    >
                      {aspect.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Frame Scale X & Y */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-[#3D3228]">
                    <span>↔️ 容器宽度:</span>
                    <span className="font-mono text-[#8C6044]">{Math.round((setting.frameScaleX || 1) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.8"
                    step="0.05"
                    value={setting.frameScaleX || 1}
                    onChange={(e) => setImageSetting(imageKey, { frameScaleX: parseFloat(e.target.value) })}
                    className="w-full accent-[#8C6044] cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-[#3D3228]">
                    <span>↕️ 容器高度:</span>
                    <span className="font-mono text-[#8C6044]">{Math.round((setting.frameScaleY || 1) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.8"
                    step="0.05"
                    value={setting.frameScaleY || 1}
                    onChange={(e) => setImageSetting(imageKey, { frameScaleY: parseFloat(e.target.value) })}
                    className="w-full accent-[#8C6044] cursor-pointer"
                  />
                </div>
              </div>

              {/* Frame Padding & Corner Radius */}
              <div className="grid grid-cols-2 gap-3 pt-1 border-t border-[#E8E1D5]">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-[#3D3228]">
                    <span>📐 边框圆角:</span>
                    <span className="font-mono text-[#8C6044]">{setting.frameRadius ?? '默认'}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="48"
                    step="2"
                    value={setting.frameRadius ?? 16}
                    onChange={(e) => setImageSetting(imageKey, { frameRadius: parseInt(e.target.value) })}
                    className="w-full accent-[#8C6044] cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-[#3D3228]">
                    <span>🖼️ 边框内边距:</span>
                    <span className="font-mono text-[#8C6044]">{setting.framePadding || 0}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="24"
                    step="2"
                    value={setting.framePadding || 0}
                    onChange={(e) => setImageSetting(imageKey, { framePadding: parseInt(e.target.value) })}
                    className="w-full accent-[#8C6044] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 2: Inner Image Content Zoom & Position */}
            <div className="bg-[#F6F2EB] p-3.5 rounded-2xl border border-[#E8E1D5] space-y-3">
              <div className="text-xs font-serif font-bold text-[#8C6044] tracking-wide flex items-center gap-1.5 border-b border-[#E8E1D5] pb-2">
                <ImageIcon className="w-3.5 h-3.5 text-[#E0A843]" />
                <span>2. 调整内部图片缩放与相对位置</span>
              </div>

              {/* Slider 1: Scale / Zoom */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-[#8C6044]">
                  <span>🔍 图片缩放比例:</span>
                  <span className="font-mono text-amber-700">{Math.round((setting.scale || 1) * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.4"
                  max="2.5"
                  step="0.05"
                  value={setting.scale || 1}
                  onChange={(e) => setImageSetting(imageKey, { scale: parseFloat(e.target.value) })}
                  className="w-full accent-[#8C6044] cursor-pointer"
                />
              </div>

              {/* Fit Mode Switcher */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#3D3228] block">🖼️ 图片填充适应模式:</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'cover', label: '裁剪填充' },
                    { id: 'contain', label: '完整居中' },
                    { id: 'fill', label: '拉伸铺满' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setImageSetting(imageKey, { fit: mode.id as any })}
                      className={`py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        (setting.fit || 'cover') === mode.id
                          ? 'bg-[#8C6044] text-white border-[#8C6044]'
                          : 'bg-white text-[#6B5C4D] border-[#E8E1D5] hover:border-[#8C6044]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Offset Position X & Y */}
              <div className="grid grid-cols-2 gap-3 pt-1 border-t border-[#E8E1D5]">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-[#3D3228]">
                    <span>↔️ 水平平移 (X):</span>
                    <span className="font-mono text-[#8C6044]">{setting.offsetX || 0}%</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    step="2"
                    value={setting.offsetX || 0}
                    onChange={(e) => setImageSetting(imageKey, { offsetX: parseInt(e.target.value) })}
                    className="w-full accent-[#8C6044] cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-[#3D3228]">
                    <span>↕️ 垂直平移 (Y):</span>
                    <span className="font-mono text-[#8C6044]">{setting.offsetY || 0}%</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    step="2"
                    value={setting.offsetY || 0}
                    onChange={(e) => setImageSetting(imageKey, { offsetY: parseInt(e.target.value) })}
                    className="w-full accent-[#8C6044] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-2 flex justify-between items-center text-xs">
              <button
                type="button"
                onClick={() => setImageSetting(imageKey, { scale: 1, fit: 'cover', offsetX: 0, offsetY: 0, frameScaleX: 1, frameScaleY: 1, framePadding: 0, frameRadius: undefined })}
                className="text-red-600 hover:underline flex items-center gap-1 font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>复位边框与尺寸</span>
              </button>

              <button
                type="button"
                onClick={() => setShowScaleModal(false)}
                className="px-5 py-2 bg-[#8C6044] text-white font-bold rounded-xl hover:bg-[#724B33] shadow-md cursor-pointer transition-all"
              >
                完成调节
              </button>
            </div>
          </div>
        </div>
      )}

      {/* URL Modal Popup */}
      {showUrlModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs text-[#3D3228]"
          onClick={(e) => {
            e.stopPropagation();
            setShowUrlModal(false);
          }}
        >
          <div
            className="bg-white rounded-2xl p-5 max-w-sm w-full border-2 border-[#E0A843] shadow-2xl text-left space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-serif font-bold text-sm text-[#3D3228] flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#E0A843]" />
              <span>输入网络图片 URL 地址</span>
            </h4>
            <form onSubmit={handleApplyUrl} className="space-y-3">
              <input
                type="url"
                required
                placeholder="https://example.com/sheep-photo.jpg"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                className="w-full px-3 py-2 border border-[#E8E1D5] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#E0A843]"
              />
              <div className="flex gap-2 justify-end text-xs">
                <button
                  type="button"
                  onClick={() => setShowUrlModal(false)}
                  className="px-3 py-1.5 text-[#6B5C4D] hover:bg-[#F6F2EB] rounded-lg"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#8C6044] text-white font-bold rounded-lg hover:bg-[#724B33]"
                >
                  确认使用图片
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
