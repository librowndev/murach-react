// A generic function type for a drop event handler
export type OnDrop<T> = (from: T, to: T) => void;