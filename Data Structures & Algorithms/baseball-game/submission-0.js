class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        let stack = []
        for(let op of operations){
            if(!isNaN(op)){
                stack.push(parseInt(op))
            }else if(op === '+'){
                stack.push(stack[stack.length - 1] + stack[stack.length - 2])
            }else if(op === 'C'){
                stack.pop()
            }
            else{
                stack.push(2*stack[stack.length-1])
            }
        }
        return stack.reduce((a,b)=>a+b,0)
    }
}
