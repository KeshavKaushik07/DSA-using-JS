/** linear search -- begin from first element and travers whole data structure until the element foud or       reach the  end
 *      no sorting is required 
 *      time complixity O(n)
 *      space complixity O(1)
 *                        
 */

function linearSearch(array,target) {
    for(let i = 0; i<array.length; i++){
        if(array[i] == target)
            return `${target} found at index ${i+1}`;
    }
    return `${target} not found`;
}