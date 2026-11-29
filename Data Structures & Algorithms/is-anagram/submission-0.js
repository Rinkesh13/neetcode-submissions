class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false
        let map = new Map();

        for(let char of s){
            map.set(char, (map.get(char)??0)+1)
        }

        for(let char of t){
            let x = (map.get(char)??0) - 1
            map.set(char, x)
            if(x< 0) return false
        }

        return true
    }
}
