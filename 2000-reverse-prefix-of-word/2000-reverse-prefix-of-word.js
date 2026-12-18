/**
 * @param {string} word
 * @param {character} ch
 * @return {string}
 */
var reversePrefix = function (word, ch) {
    let arr = word.split("");

    let left = 0;
    let right = word.indexOf(ch);

    if (right === -1) {
        return word;
    }

    while (left <= right) {
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    
    return arr.join("");
};