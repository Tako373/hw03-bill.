// bill.js - split the bill between friends
const billText = "87"
const friends = 4;
const wallet = 25 ;

const bill = Number(billText);
const leftover = bill % friends;

const eachshare = (bill-leftover)/friends;

 console.log(bill,leftover,eachshare);
 const friendshare = friends  % 2 === 0;
 console.log(friendshare);

 let canpayshare = wallet >= eachshare && bill > 0;
 console.log(canpayshare) 
 console.log(Number("ten"))
 // returns NaN because "ten" is text , not a numeric value that can be converted to a number.
 




