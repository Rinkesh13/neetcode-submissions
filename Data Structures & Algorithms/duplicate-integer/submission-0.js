class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let mp = new Map()
        for(let num of nums){
            mp.set(num, (mp.get(num) ?? 0) + 1)
        }
        for(let [_,count] of mp){
            if(count>1) return true
        }
        return false
    }
}
