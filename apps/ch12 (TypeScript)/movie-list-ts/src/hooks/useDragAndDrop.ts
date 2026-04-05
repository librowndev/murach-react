import { useRef } from "react";

import type { OnDrop } from "../types/DragAndDrop";

// Generic type parameter T for the item type being dragged
export const useDragAndDrop = <T>(onDrop: OnDrop<T>) => {
    // Ref to store the item being dragged
    const dragItem = useRef<T | null>(null);

    // Ref to store the item currently being hovered over  
    // (potential drop target)
    const dragOverItem = useRef<T | null>(null);

    // called when dragging starts; records the item being dragged
    const handleDragStart = (item: T) => {
        dragItem.current = item;
    };

    // called when a dragged item enters another item's space;
    // stores the item currently being hovered over
    const handleDragEnter = (item: T) => {
        dragOverItem.current = item;
    };

    // called when a dragged item is dragged over a valid drop target;
    // required to allow drop (browser prevents drop by default)
    const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
    };

    // Called when dragging ends (drop or cancel)
    const handleDragEnd = () => {
        // Get the current items from the refs
        const from = dragItem.current;     // source item
        const to = dragOverItem.current;   // target item

        // If both refs are set and point to different items,
        // call onDrop with source and target items
        if (from !== null && to !== null && from !== to) {
            onDrop(from, to);
        }

        // Reset for next drag
        dragItem.current = null;
        dragOverItem.current = null;
    };

    // Return the drag event handlers 
    return { 
        handleDragStart, 
        handleDragOver,
        handleDragEnter, 
        handleDragEnd 
    };
};