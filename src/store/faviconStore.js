import { create } from 'zustand'

const initialCrop = {
  x: 0,
  y: 0,
  scale: 1,
  zoom: 1,
}

export const useFaviconStore = create((set, get) => ({
  uploadedImage: null,
  generatedFiles: {},
  isGenerating: false,
  cropSettings: initialCrop,
  downloadStatus: 'idle',
  error: '',
  setUploadedImage: (image) => set({ uploadedImage: image, error: '' }),
  setCropSettings: (cropSettings) => set({ cropSettings }),
  resetCropSettings: () => set({ cropSettings: initialCrop }),
  setGeneratedFiles: (files) => set({ generatedFiles: files }),
  setGenerating: (value) => set({ isGenerating: value }),
  setDownloadStatus: (value) => set({ downloadStatus: value }),
  setError: (error) => set({ error }),
  clear: () => set({ uploadedImage: null, generatedFiles: {}, cropSettings: initialCrop, downloadStatus: 'idle', error: '' }),
  getPreviewImage: () => get().uploadedImage,
}))
