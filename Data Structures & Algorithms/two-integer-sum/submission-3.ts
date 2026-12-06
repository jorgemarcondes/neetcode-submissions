class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const numsMap = new Map();

        for (let i = 0; i < nums.length; i++) {
            const diff = target - nums[i]
            const j = numsMap.get(diff);
            if (Number.isInteger(j)) {
                return [i, j];
            }

            numsMap.set(nums[i], i);
        }
        
        return [];
    }
}
