// maximum number of array -------------------

// let arr = [100,2,3,56,1,99];
// let max = arr[0];
// for(let i = 0 ; i<arr.length;i++)
// {
//     if(arr[i] > max)
//         max = arr[i]
// }
// console.log(max);


// find accurence of element in a list -------------------

// let arr = [1,2,3,3,1,5,1,6,1,2];

// let count = 0;

// let num = 1;
// for(let i = 0 ; i<arr.length;i++)
// {
//     if(arr[i] == num)
//         count++;
// }
// console.log(count);

// reverse an array ------------------------

// let arr = [1,2,3,4,5,6,7];
// let j = arr.length-1;
// let temp = 0
// for(let i = 0 ;i < arr.length/2;i++)
// {
//     arr.i
//     temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
//     j--;
// }
// console.log(arr);


//  function parent() {
//     let count = 0;

//     return function(){
//         count++;
//         return count;
//     }
// }
// let child = parent();
// console.log(child());
// console.dir(child);

// var twoSum = function(nums, target) {
   
//     for(let i = 0; i< nums.length; i++)
//     {
//         let first = nums[i];
//         let diff = target - first;

//         let second = nums.indexOf(diff);

//         if(second != -1){
//             return {i,second};
//         }
//     }

//     return {};
// };

// let arr = [2,7,11,15];

// console.log(twoSum(arr,9));

// let arr = [2,7,11,15]
// let target=9
// function twoSum(arr,target){
// let map={}
// for (let i = 0; i < arr.length; i++) {
//     let num=target-arr[i]
//     if(map[num]!==undefined){
//        return [map[num],i] 
//     }
//     map[arr[i]]=i
// }
// }

// console.log(twoSum(arr,target))

// what if function take memory and destroy

// let info = [100,200,201,202,203,204,205,1,3,2,4,5,6,7,8];

// let sort = info.sort((a,b)=> a-b);
// console.log(sort);
// let count = 0;
// let long = [];
// for(let i = 0; i<sort.length; i++){
//     if((sort[i+1]-sort[i]) == 1 ){
//         long.push(++count);
//     }else{
//         count = 0;
//     }

// }
// console.log(long);
// console.log(long.sort((a,b)=>a-b).pop()+1);

// var longestCommonPrefix = function (strs) {
//     if (strs.length === 0) return "";
//     let prefix = strs[0];
//     for (let i = 1; i < strs.length; i++)
//         while (strs[i].indexOf(prefix) != 0) {
//             prefix = prefix.slice(0, prefix.length - 1);
//             if (prefix === "") return "";
//         }
//     return prefix;
// };

// strs = ["flower","flow","flight"];

// console.log(strs[0].slice(0,strs[0].length-1));
// data = "fl";
// data1 = "fl";

// console.log(data.indexOf(data1));



// console.log(longestCommonPrefix(strs));

console.log(345%10,345/10);

class Queue {
    constructor(){
        this.array = [];
    }
    push(item){
        this.array.push(item);
    }
    pop(item){
        let x = tthis.array.shift();

        console.log(this.array);
        return x;
    }
}


