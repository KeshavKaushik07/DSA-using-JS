let data = await new Promise(res => setTimeout(()=>res("hello"),2000));

console.log(data);