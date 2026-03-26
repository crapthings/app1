'use client'

import { create } from 'zustand'

export const useProjectUiStore = create((set) => ({
  timelineFilter: 'all',
  setTimelineFilter: (timelineFilter) => set({ timelineFilter })
}))
