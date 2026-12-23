// Module-level cache remembering missing PNG paths so switching nodes never flickers or re-probes repeatedly.
export const failedImageCache = new Set<string>();
