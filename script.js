function number(str) {
  return /^\d+$ /.test(str);

}

console.log(number(487326)); 
console.log(number("knv3914")); 

console.info(number); // инфо написал по приколу 



function tickSec() {
  console.log("Секунда прошла");
}

setInterval(tickSec, 1000);




const seconds = () => {
    let i = 1;
    const interval = setInterval(() => {
        console.log(i);
        i++;
        if (i > 10) {
            clearInterval(interval);
        }
    }, 1000);
};


console.log(seconds);




















