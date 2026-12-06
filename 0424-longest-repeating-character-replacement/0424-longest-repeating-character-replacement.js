/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
    let left = 0
    let maxLength = 0
    let maxFrequency = 0
    let map = new Map()
    
    for (let right = 0; right < s.length; right++) {

        map.set(s[right], (map.get(s[right]) || 0) + 1);
        maxFrequency = Math.max(maxFrequency, map.get(s[right]));

        while (right - left + 1 - maxFrequency > k) {
            map.set(s[left], map.get(s[left]) - 1)
            left++
        }

        maxLength = Math.max(maxLength, right - left + 1)
    }

    return maxLength
};




