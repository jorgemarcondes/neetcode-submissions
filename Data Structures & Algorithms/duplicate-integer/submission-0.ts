class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const checkList = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            if (checkList.has(nums[i])) return true;

            checkList.set(nums[i], i);
        }

        return false;
    }
}
