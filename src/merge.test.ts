import { merge } from './merge';

describe('merge function', () => {
  describe('merge', () => {
    test('should merge three simple sorted arrays', () => {
      const collection_1 = [1, 3, 5];
      const collection_2 = [6, 4, 2];
      const collection_3 = [7, 8, 9];
      
      const result = merge(collection_1, collection_2, collection_3);
      expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    test('should handle empty arrays', () => {
      expect(merge([], [], [])).toEqual([]);
      expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
      expect(merge([], [3, 2, 1], [])).toEqual([1, 2, 3]);
      expect(merge([], [], [1, 2, 3])).toEqual([1, 2, 3]);
    });

    test('should handle single element arrays', () => {
      const result = merge([1], [2], [3]);
      expect(result).toEqual([1, 2, 3]);
    });

    test('should handle arrays with duplicate values', () => {
      const collection_1 = [1, 3, 5];
      const collection_2 = [5, 3, 1];
      const collection_3 = [2, 4, 6];
      
      const result = merge(collection_1, collection_2, collection_3);
      expect(result).toEqual([1, 1, 2, 3, 3, 4, 5, 5, 6]);
    });

    test('should handle negative numbers', () => {
      const collection_1 = [-5, -3, -1];
      const collection_2 = [0, -2, -4];
      const collection_3 = [-6, 1, 2];
      
      const result = merge(collection_1, collection_2, collection_3);
      expect(result).toEqual([-6, -5, -4, -3, -2, -1, 0, 1, 2]);
    });

    test('should handle arrays of different lengths', () => {
      const collection_1 = [1];
      const collection_2 = [10, 8, 6, 4, 2];
      const collection_3 = [3, 5, 7, 9, 11, 13];
      
      const result = merge(collection_1, collection_2, collection_3);
      expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13]);
    });

    test('should handle zero values', () => {
      const collection_1 = [-2, 0, 2];
      const collection_2 = [3, 1, -1];
      const collection_3 = [-3, 0, 4];
      const result = merge(collection_1, collection_2, collection_3);
      expect(result).toEqual([-3, -2, -1, 0, 0, 1, 2, 3, 4]);
    });

    test('should handle large numbers', () => {
      const collection_1 = [100, 200, 300];
      const collection_2 = [600, 500, 400];
        const collection_3 = [150, 250, 350];
      
      const result = merge(collection_1, collection_2, collection_3);
      expect(result).toEqual([100, 150, 200, 250, 300, 350, 400, 500, 600]);
    });

    test('should maintain stability with equal elements', () => {
      const collection_1 = [1, 1, 1];
        const collection_2 = [2, 2, 2];
      const collection_3 = [1, 1, 1];
      
      const result = merge(collection_1, collection_2, collection_3);
      expect(result).toEqual([1, 1, 1, 1, 1, 1, 2, 2, 2]);
    });

    test('should handle edge case with one empty and two non-empty arrays', () => {
      const collection_1: number[] = [];
      const collection_2 = [4, 3, 2, 1];
      const collection_3 = [5, 6, 7, 8];
      
      const result = merge(collection_1, collection_2, collection_3);
      expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    });

    test('should verify the result is properly sorted', () => {
      const collection_1 = [2, 4, 6, 8, 10];
      const collection_2 = [9, 7, 5, 3, 1];
      const collection_3 = [11, 12, 13];
      
      const result = merge(collection_1, collection_2, collection_3);
      for (let i = 1; i < result.length; i++) {
        expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
      }
      expect(result.length).toBe(13);
      expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
    });
  });
});
