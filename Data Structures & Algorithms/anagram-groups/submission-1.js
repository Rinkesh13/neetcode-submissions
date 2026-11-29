class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let mp = new Map();

        for(let str of strs){
            const sortedStr = str.split('').sort().join('');
            let val = mp.get(sortedStr) ?? []
            val.push(str)
            mp.set(sortedStr, val)
        }



        return [...mp.values()];
    }
}
