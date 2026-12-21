/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumCount = function (nums) {
    let start = 0;
    let end = nums.length - 1;

    let firstNonNegative = nums.length;
    let firstPositive = nums.length;

    while (start <= end) {
        let mid = Math.floor((start + end) / 2);

        if (nums[mid] < 0) {
            start = mid + 1;
        } else {
            firstNonNegative = mid;
            end = mid - 1;
        }
    }

    let negativeCount = firstNonNegative;

    start = 0;
    end = nums.length - 1;

    while (start <= end) {
        let mid = Math.floor((start + end) / 2);
        
        if (nums[mid] > 0) {
            firstPositive = mid;
            end = mid - 1;
        } else {
            start = mid + 1;
        }
    }

    let positiveCount = nums.length - firstPositive;

    return Math.max(negativeCount, positiveCount);
};