/**
 * @param {number[]} arr
 * @return {number}
 */
var findLucky = function (arr) {
    let map = new Map()
    let lucky = -1

    for (let i = 0; i < arr.length; i++) {
        map.set(arr[i], (map.get(arr[i]) || 0) + 1);
    }

    for (let [key, value] of map) {
        if (key === value) {
            lucky = Math.max(lucky, key)
        }
    }

    return lucky
};







