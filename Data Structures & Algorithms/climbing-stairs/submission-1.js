class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    
    climbStairs(n) {
        if(n<=3)
        return n;
        let x= 2 , y = 3, temp
        for(let i = 4; i<=n ; i++ ){
            temp = y;
            y = x+y;
            x = temp
        }
        return y;
    }

}
