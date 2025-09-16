export { merge } from './merge';
import { merge } from './merge';

console.log('=== Merge Arrays Demo ===\n');
const collection_1 = [1, 3, 5, 7];
const collection_2 = [8, 6, 4, 2]; 
const collection_3 = [9, 10, 11, 12];  

console.log('Example 1:');
console.log('Collection 1 (ascending):', collection_1);
console.log('Collection 2 (descending):', collection_2);
console.log('Collection 3 (ascending):', collection_3);
console.log('Merged result:', merge(collection_1, collection_2, collection_3));
console.log();