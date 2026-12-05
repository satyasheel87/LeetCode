/**
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function (fruits) {
    let left = 0
    let map = new Map()
    let maxLength = 0

    for (let right = 0; right < fruits.length; right++) {
        map.set(fruits[right], (map.get(fruits[right]) || 0) + 1)

        while (map.size > 2) {
            map.set(fruits[left], (map.get(fruits[left]) || 0) - 1)
            if (map.get(fruits[left]) === 0) {
                map.delete(fruits[left])
            }
            left++
        }
        
        maxLength = Math.max(maxLength, right - left + 1)
    }
    return maxLength
};