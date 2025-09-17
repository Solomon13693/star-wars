import type { SearchHistoryItem } from "../types";

const SEARCH_HISTORY_KEY = 'swSearchHistory';
const MAX_HISTORY_ITEMS = 10;

export const searchHistoryService = {

    getHistory(): SearchHistoryItem[] {
        try {
            const stored = localStorage.getItem(SEARCH_HISTORY_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading search history:', error);
            return [];
        }
    },

    addToHistory(item: Omit<SearchHistoryItem, 'timestamp'>): void {
        try {
            const history = this.getHistory();
            const newItem: SearchHistoryItem = {
                ...item,
                timestamp: Date.now()
            };

            const filteredHistory = history.filter(h => h.id !== item.id);

            filteredHistory.unshift(newItem);

            const limitedHistory = filteredHistory.slice(0, MAX_HISTORY_ITEMS);

            localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(limitedHistory));
        } catch (error) {
            console.error('Error adding to search history:', error);
        }
    },

    clearHistory(): void {
        localStorage.removeItem(SEARCH_HISTORY_KEY);
    },

    removeFromHistory(itemId: string): void {
        try {
            const history = this.getHistory();
            const filteredHistory = history.filter(h => h.id !== itemId);
            localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(filteredHistory));
        } catch (error) {
            console.error('Error removing from search history:', error);
        }
    }
};
