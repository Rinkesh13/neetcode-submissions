class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let min = 1, max = piles[0]
        for (let pile of piles) {
            if (pile > max) {
                max = pile
            }
        }
        
        while (min <= max) {
            let mid = Math.floor((min + max) / 2)
            let totalHours = 0

            for(let pile of piles){
                totalHours += Math.ceil(pile/mid)
                if(totalHours > h) break;
            }

            if (totalHours > h) min = mid + 1
            else max = mid - 1
        }
        return min
    }
}
