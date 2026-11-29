class StockSpanner {
    constructor() {
        this.stack = []
    }

    /**
     * @param {number} price
     * @return {number}
     */
    next(price) {
        let ans = 1;
        while(this.stack.length > 0){
            if(price >= this.stack[this.stack.length - 1][0]){
                let [_,count]= this.stack.pop()
                ans += count
            }
            else{
                break;
            }
        }
        this.stack.push([price, ans])

        return ans;
    }
}

/**
 * Your StockSpanner object will be instantiated and called as such:
 * var obj = new StockSpanner()
 * var param_1 = obj.next(price)
 */
