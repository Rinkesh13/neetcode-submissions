class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map();
        let ans = []
        for(let x of nums){
            map.set(x,(map.get(x) ?? 0) + 1)
        }
        let arr = Array.from({length: nums.length+1}, ()=>[])
        for (let [val, count] of map){
            arr[count].push(val)
        }
        for(let i = arr.length -1; i>=0; i--){
            let temp = arr[i];
            for(let j = 0; j< temp.length; j++){
                if(k<=0){
                    return ans;
                }
                ans.push(temp[j])
                k--;
            }
        }

        return ans;
    }
}
