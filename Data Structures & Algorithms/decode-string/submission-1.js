class Solution {
    isDigit(char) {
        return char >= '0' && char <= '9';
    }

    decodeString(s) {
        let stack = [];

        for (let i = 0; i < s.length; i++) {
            if (s[i] !== ']') {
                stack.push(s[i]);
            } else {
                
                let substr = '';
                while (stack[stack.length - 1] !== '[') {
                    substr = stack.pop() + substr;
                }
                stack.pop(); 

        
                let num = '';
                while (stack.length > 0 && this.isDigit(stack[stack.length - 1])) {
                    num = stack.pop() + num;
                }


                stack.push(substr.repeat(Number(num)));
            }
        }

        return stack.join('');
    }
}