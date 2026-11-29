/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {
        let stack = []
        let slow = head, fast = head;
        while (fast && fast.next) {
            fast = fast.next.next
            slow = slow.next
        }
        while (slow) {
            stack.push(slow)
            slow = slow.next
        }

        let p = head, q = head

        while (stack.length > 0) {
            q = p.next
            let temp = stack.pop()
            if (p === temp) {
                p.next = null
                return head;
            }
            p.next = temp
            if (temp === q) {
                temp.next = null;
                return head;
            }
            temp.next = q
            p = q

        }

        return head;
    }
}
