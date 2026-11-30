/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function (s, k) {
    let count = 0;
    let maxCount = 0;
    let vowels = "aeiou";

    for (let i = 0; i < k; i++) {
        if (vowels.includes(s[i])) {
            count++;
        }
    }
    maxCount = count;

    for (let i = k; i < s.length; i++) {
        if (vowels.includes(s[i - k])) {
            count--;
        }
        if (vowels.includes(s[i])) {
            count++;
        }
        maxCount = Math.max(maxCount, count);
    }

    return maxCount;
};
