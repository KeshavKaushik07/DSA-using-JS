/**Binary Search --
 *              only applied to sorted data strcture
 *              time complixity O(log n)
 *              space complixity O(1)
 */

function binarySearch(array,target){
    let low = 0;
    let high = array.length-1;

    while(low <= high){

        let mid = low + Math.floor((high-low)/2);

        if(array[mid] == target)
            return `${target} found at index ${mid}`
        else if(array[mid] < target)
            low = mid+1;
        else
            high = mid-1;

    }
    console.log(array)
    return `${target} not found`;
}

console.log(binarySearch([3,4,5,6,7,8,9],7));