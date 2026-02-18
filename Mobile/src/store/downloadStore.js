import { create } from 'zustand';

export const useDownloadStore = create((set) => ({
  downloads: [],
  downloadProgress: {},

  addDownload: (contentId, filename) =>
    set((state) => ({
      downloads: [...state.downloads, { contentId, filename, status: 'downloading' }],
    })),

  updateProgress: (contentId, progress) =>
    set((state) => ({
      downloadProgress: {
        ...state.downloadProgress,
        [contentId]: progress,
      },
    })),

  completeDownload: (contentId) =>
    set((state) => ({
      downloads: state.downloads.map((d) =>
        d.contentId === contentId ? { ...d, status: 'completed' } : d
      ),
    })),

  removeDownload: (contentId) =>
    set((state) => ({
      downloads: state.downloads.filter((d) => d.contentId !== contentId),
      downloadProgress: {
        ...state.downloadProgress,
        [contentId]: undefined,
      },
    })),

  getDownloadStatus: (contentId) =>
    (state) =>
      state.downloads.find((d) => d.contentId === contentId) ||
      state.downloadProgress[contentId],
}));
