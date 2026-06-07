import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ViewerState {
  autoRotate: boolean;
  shiny: boolean;
  showGrid: boolean;
  environment: "studio" | "sunset" | "city" | "night" | "dawn";
  toggleAutoRotate: () => void;
  toggleShiny: () => void;
  toggleGrid: () => void;
  setEnvironment: (env: ViewerState["environment"]) => void;
  /** Bumping this signals the viewer to reset camera/orbit. */
  resetSignal: number;
  requestReset: () => void;
}

export const useViewerStore = create<ViewerState>()(
  persist(
    (set) => ({
      autoRotate: true,
      shiny: false,
      showGrid: false,
      environment: "studio",
      resetSignal: 0,
      toggleAutoRotate: () => set((s) => ({ autoRotate: !s.autoRotate })),
      toggleShiny: () => set((s) => ({ shiny: !s.shiny })),
      toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
      setEnvironment: (environment) => set({ environment }),
      requestReset: () => set((s) => ({ resetSignal: s.resetSignal + 1 })),
    }),
    { name: "pv-viewer", partialize: (s) => ({ autoRotate: s.autoRotate, environment: s.environment }) },
  ),
);
