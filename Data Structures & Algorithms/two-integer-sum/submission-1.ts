class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const numsMap = new Map();
        
        for (let i = 0; i < nums.length; i++) {
            numsMap.set(nums[i], i);
        }

        for (let i = 0; i < nums.length; i++) {
            const j = numsMap.get(target - nums[i]);
            if (Number.isInteger(j) && i !== j) {
                return [i, j];
            }
        }
        
        return [];
    }
}
