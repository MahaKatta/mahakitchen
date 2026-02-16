/**
 * Sanitizes data coming from Firestore to ensure it is JSON-serializable.
 * Specifically converts Firestore Timestamps to ISO strings or numbers.
 */
export const sanitizeFirestoreData = (data: any): any => {
  if (!data || typeof data !== 'object') return data;

  // Handle Arrays
  if (Array.isArray(data)) {
    return data.map(item => sanitizeFirestoreData(item));
  }

  const sanitized: any = {};
  for (const key in data) {
    const value = data[key];

    if (value && typeof value === 'object') {
      // Check if it's a Firestore Timestamp (has toDate method or specific internal structure)
      if (typeof value.toDate === 'function') {
        sanitized[key] = value.toDate().toISOString();
      } 
      // Handle nested objects
      else {
        sanitized[key] = sanitizeFirestoreData(value);
      }
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

/**
 * Safely extracts error info from Firebase errors to avoid circular reference issues during logging.
 */
export const getSafeErrorMessage = (err: any): string => {
  if (typeof err === 'string') return err;
  return `[${err?.code || 'unknown'}] ${err?.message || 'An unexpected error occurred'}`;
};
