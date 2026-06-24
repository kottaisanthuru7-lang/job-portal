// Small wrapper around localStorage so a saved job (or a demo "applied"
// state) survives a page refresh. Wrapped in try/catch because localStorage
// can throw in privacy modes / disabled-storage browsers.

const STORAGE_KEY = 'campusboard_state_v1'

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { saved: [], applied: [] }
    const parsed = JSON.parse(raw)
    return {
      saved: Array.isArray(parsed.saved) ? parsed.saved : [],
      applied: Array.isArray(parsed.applied) ? parsed.applied : [],
    }
  } catch (err) {
    console.warn('CampusBoard: could not read saved data', err)
    return { saved: [], applied: [] }
  }
}

export function persistState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (err) {
    console.warn('CampusBoard: could not persist data', err)
  }
}
