class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set(nums);
        let ans = 0;

        for(let num of set){
            if(!set.has(num-1)){
                let i = 1
                while(set.has(num+i)) i++
                ans = Math.max(ans,i)
            }
        }

        return ans;
    }
}
