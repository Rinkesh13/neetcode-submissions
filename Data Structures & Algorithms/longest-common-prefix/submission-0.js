class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let ans = ''
        let len = strs[0].length, i = 0;
        
        while(i< len){
            let s = strs[0][i]
            
            for(let j=1; j< strs.length; j++){
                if(strs[j][i]!==s){
                    return ans;
                }
            }
            i++
            
            ans+=s
        }
        return ans
    }
}
