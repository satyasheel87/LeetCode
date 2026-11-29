/**
 * @param {character[]} letters
 * @param {character} target
 * @return {character}
 */
var nextGreatestLetter = function (letters, target) {
    let st = 0
    let end = letters.length - 1

    while (st <= end) {
        let mid = Math.floor((st + end) / 2)
        if (letters[mid] > target) {
            end = mid - 1
        } else {
            st = st + 1
        }
    }

    return letters[st % letters.length]
};