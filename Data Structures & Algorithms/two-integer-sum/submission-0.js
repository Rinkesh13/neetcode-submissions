class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let mp = new Map()

        for(let i = 0; i< nums.length; i++){
            if(mp.get(target-nums[i]) > 0){
                return [mp.get(target-nums[i])-1, i]
            }
            mp.set(nums[i],i + 1)
        }

    }
}
