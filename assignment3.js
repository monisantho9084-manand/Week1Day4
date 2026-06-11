const str1="javascript"
const find1="a"

let count1=0;
for(i=0;i<str1.length;i++)
{
    if(str1[i]=="a")
        count1++;
}
console.log(count1);

let count=str1.split(find1).length-1;
console.log(count);