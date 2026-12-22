/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var relativeSortArray = function (arr1, arr2) {
        let map = new Map();
        for (let i = 0; i < arr1.length; i++) {
            map.set(arr1[i], (map.get(arr1[i]) || 0) + 1);
        }

        let result = [];
        for (let i = 0; i < arr2.length; i++) {
            while (map.get(arr2[i]) > 0) {
                result.push(arr2[i]);
                map.set(arr2[i], map.get(arr2[i]) - 1);
            }
            map.delete(arr2[i]);
        }

        let remaining = [];
        for (let [key, value] of map) {
            for (let i = 0; i < value; i++) {
                remaining.push(key);
            }
        }

        for (let i = 0; i < remaining.length - 1; i++) {
            for (let j = 0; j < remaining.length - 1 - i; j++) {
                if (remaining[j] > remaining[j + 1]) {
                    let temp = remaining[j];
                    remaining[j] = remaining[j + 1];
                    remaining[j + 1] = temp;
                }
            }
        }

        return [...result, ...remaining];
};