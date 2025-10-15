const DRAFT_KEY_PREFIX = 'recipe_draft_';
const DRAFT_TIMESTAMP_KEY = 'recipe_draft_timestamp';

export const saveDraft = (draftData, draftId = 'create') => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${draftId}`;
    const timestamp = new Date().toISOString();
    const draft = {
      ...draftData,
      savedAt: timestamp,
    };
    localStorage.setItem(key, JSON.stringify(draft));
    localStorage.setItem(`${key}_${DRAFT_TIMESTAMP_KEY}`, timestamp);
    return true;
  } catch (error) {
    console.error('Error saving draft:', error);
    return false;
  }
};

export const loadDraft = (draftId = 'create') => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${draftId}`;
    const draftJson = localStorage.getItem(key);
    if (!draftJson) return null;
    return JSON.parse(draftJson);
  } catch (error) {
    console.error('Error loading draft:', error);
    return null;
  }
};

export const deleteDraft = (draftId = 'create') => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${draftId}`;
    localStorage.removeItem(key);
    localStorage.removeItem(`${key}_${DRAFT_TIMESTAMP_KEY}`);
    return true;
  } catch (error) {
    console.error('Error deleting draft:', error);
    return false;
  }
};

export const hasDraft = (draftId = 'create') => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${draftId}`;
    return localStorage.getItem(key) !== null;
  } catch (error) {
    return false;
  }
};

export const getDraftTimestamp = (draftId = 'create') => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${draftId}`;
    return localStorage.getItem(`${key}_${DRAFT_TIMESTAMP_KEY}`);
  } catch (error) {
    return null;
  }
};

export const formatDraftTime = (timestamp) => {
  if (!timestamp) return '';
  const now = new Date();
  const savedTime = new Date(timestamp);
  const diffMs = now - savedTime;
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Baru saja';
  if (diffMins < 60) return `${diffMins} menit yang lalu`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} jam yang lalu`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} hari yang lalu`;
  return savedTime.toLocaleDateString('id-ID');
};