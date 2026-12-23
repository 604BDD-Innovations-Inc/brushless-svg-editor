import { create } from "zustand";

import { TUTORIALS_ENABLED } from "@/config/config";

interface TutorialStore {
  tutorial: boolean
  setTutorial: (tutorial: boolean) => void
}

const getInitialTutorialValue = (): boolean => {
  // If tutorials are globally disabled, always return false
  if (!TUTORIALS_ENABLED) {
    return false;
  }

  if (typeof window !== 'undefined') {
    const storedValue = localStorage.getItem("show-tutorial");
    return storedValue !== null ? JSON.parse(storedValue) : true;
  } else {
    return true
  }
};

export const useTutorialStore = create<TutorialStore>((set) => ({
  tutorial: getInitialTutorialValue(),
  setTutorial: (tutorial: boolean) => set({tutorial})
}));
