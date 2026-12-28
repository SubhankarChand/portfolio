import React, { useState } from 'react';
import { Image as ImageIcon, PlayCircle, Maximize2, X } from 'lucide-react';

/**
 * Displays project screenshots (with graceful placeholders until files are added
 * to frontend/public/projects/<slug>/), optional demo video, and Gamma embed fallback.
 */
const ProjectMediaGallery = ({ media, projectTitle }) => {
  const [failedImages, setFailedImages] = useState({});
  const [lightboxImage, setLightboxImage] = useState(null);

  const screenshots = media?.screenshots || [];
  const videoUrl = media?.videoUrl;
  const embedUrl = media?.embedUrl;

  const markImageFailed = (src) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <div className="space-y-8">
      {/* Lightbox modal for full-size screenshot preview */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <p className="text-sm text-slate-300 font-medium">{lightboxImage.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Close screenshot preview"
              >
                <X size={20} />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full max-h-[80vh] object-contain bg-[#0b1329]"
            />
          </div>
        </div>
      )}

      {/* Screenshots Grid */}
      {screenshots.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {screenshots.map((shot, idx) => {
            const isMissing = Boolean(failedImages[shot.src]);

            return (
              <div
                key={shot.src}
                className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden flex flex-col"
              >
                {!isMissing ? (
                  <button
                    type="button"
                    onClick={() => setLightboxImage(shot)}
                    className="group relative aspect-video w-full bg-[#0b1329] overflow-hidden text-left cursor-zoom-in"
                  >
                    <img
                      src={shot.src}
                      alt={`${projectTitle} screenshot ${idx + 1}`}
                      onError={() => markImageFailed(shot.src)}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 p-2 rounded-lg bg-slate-900/80 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity border border-slate-700">
                      <Maximize2 size={16} />
                    </span>
                  </button>
                ) : (
                  <div className="aspect-video w-full bg-[#0b1329] border-b border-slate-800/80 flex flex-col items-center justify-center p-6 text-center">
                    <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 mb-3 border border-cyan-500/20">
                      <ImageIcon size={24} />
                    </div>
                    <p className="text-sm font-semibold text-slate-200 mb-1">
                      Screenshot Placeholder {idx + 1}
                    </p>
                    <p className="text-xs text-slate-400 max-w-xs">
                      Drop your image at{' '}
                      <code className="text-cyan-300 bg-slate-800 px-1.5 py-0.5 rounded">
                        public{shot.src}
                      </code>
                    </p>
                  </div>
                )}

                <div className="p-4 border-t border-slate-800/70">
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {shot.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Optional Demo Video */}
      {videoUrl && (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-800 text-xs font-mono uppercase tracking-wider text-cyan-400">
            <PlayCircle size={15} />
            <span>Demo Video</span>
          </div>
          <video
            src={videoUrl}
            controls
            className="w-full max-h-[480px] bg-black"
          />
        </div>
      )}

      {/* Optional Gamma Presentation Embed */}
      {embedUrl && (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-800 text-xs font-mono uppercase tracking-wider text-cyan-400">
            Interactive Case-Study Presentation
          </div>
          <div className="w-full h-[460px] bg-[#0b1329]">
            <iframe
              src={embedUrl}
              className="w-full h-full border-none"
              allow="fullscreen"
              title={`${projectTitle} Presentation`}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectMediaGallery;
