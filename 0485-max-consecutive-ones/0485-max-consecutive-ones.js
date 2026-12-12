/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function (nums) {
    let maxCoutn = 0;
    let count = 0;

    for (let i = 0; i < nums.length; i++) {

        count += nums[i];
        maxCoutn = Math.max(maxCoutn, count);

        if (nums[i] === 0) count = 0;
    }
    
    return maxCoutn;
};