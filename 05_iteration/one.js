//++++++++++++++++++++++FOR LOOP+++++++++++++++++++++++

for(let index = 0; index <= 10; index++)
{
    let element = index;
    //console.log(element);
}

for(let i = 0; i <= 8; i++)
{
    let num = i;

    if(num == 5)
    {
      //  console.log("5 is the best Number");
    }
    //console.log(num);
}

for (let i = 1; i <= 10; i++)
{
    for(let j = 1; j <= 10; j++)
    {
       // console.log(i  +  ' * '  +  j  +  ' = '  + i * j);
    }
}

let myArray = ["Flash", "SpiderMan","SuperMan","IronMan"];
//console.log(myArray.length);
for(let i = 0; i < myArray.length; i++)
{
    const element = myArray[i];
  //  console.log(element);
}

for(let i = 1; i <= 20; i++)
{
    if(i == 5)
    {
   //     console.log(`Detected 5`);
        break  //  Immediately exits the loop.
    }
 //    console.log(i);
}

for(let i = 1; i <= 20; i++)
{
    if(i == 5)
    {
        console.log(`Detected 5`);
        continue   //  Skips the current iteration of the loop and moves to the next iteration.
    }
     console.log(i);
}