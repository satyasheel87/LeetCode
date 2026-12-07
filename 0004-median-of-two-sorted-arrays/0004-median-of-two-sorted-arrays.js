/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function (nums1, nums2) {
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }

    let m = nums1.length;
    let n = nums2.length;

    let start = 0;
    let end = m;

    let half = Math.floor((m + n + 1) / 2);

    while (start <= end) {
        let partition1 = Math.floor((start + end) / 2);
        let partition2 = half - partition1;

        let left1 = partition1 === 0 ? -Infinity : nums1[partition1 - 1];
        let right1 = partition1 === m ? Infinity : nums1[partition1];

        let left2 = partition2 === 0 ? -Infinity : nums2[partition2 - 1];
        let right2 = partition2 === n ? Infinity : nums2[partition2];

        if (left1 > right2) {
            end = partition1 - 1;
        } else if (left2 > right1) {
            start = partition1 + 1;
        } else {
            // Correct partition found
            if ((m + n) % 2 === 0) {
                return (Math.max(left1, left2) + Math.min(right1, right2)) / 2;
            } else {
                return Math.max(left1, left2);
            }
        }
    }
};