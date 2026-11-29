class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let ans ;
        let count = 0
        for(let num of nums){
            if(count == 0){
                ans = num;
                count++
                continue
            }
            if(ans == num){
                count++
            }else
            count--
        }
        return ans;
    }
}
