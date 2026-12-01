/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} threshold
 * @return {number}
 */
var numOfSubarrays = function (arr, k, threshold) {
    let count = 0
    let subArrSum = 0
    
    for (let i = 0; i < k; i++) {
        subArrSum += arr[i]
    }

    if (Math.floor(subArrSum / k) >= threshold) {
        count++
    }

    for (let i = k; i < arr.length; i++) {
        subArrSum -= arr[i - k]
        subArrSum += arr[i]
        if (Math.floor(subArrSum / k) >= threshold) {
            count++
        }
    }
    
    return count
};