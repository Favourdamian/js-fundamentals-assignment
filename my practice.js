"use strict" ; 

// alert("Good morning!");
// alert("Good morning, Obiagwu Favour!");

// const tShirt = $10;
// const socks = $8;
// const dinnerPlates = $20;

// const name = "my name is"
//     let me="favour"
//       console.log(`${name} ${me}`);
//     console.log(`thank you
//     come again!`);

// alert("hello");


// let variable = 3;
// console.log(variable * 2);

// let cartQuantity = 0;

// 	var cartQuantityDisplay = document.getElementById("cartQuantityDisplay");


//   let firstNumber = "";
//   let operator = "";
//   let secondNumber = "";

// 	  function updateDisplay(value) {
//       document.getElementById("display").value = value;
//     }

//   function pressNumber(num) {
//     if (operator === "") {
//       firstNumber += num;
//       updateDisplay(firstNumber);
//     } else {
//       secondNumber += num;
//       updateDisplay(secondNumber);
//     }
//   }

// 	function pressPlus() {
//     operator = "+";
//     updateDisplay(operator);
//   }

// 	function pressMinus() {
// 		operator = "-";
// 		updateDisplay(operator);
// 	}


// 	function pressMultiply() {
//     operator = "*";
//     updateDisplay(operator);
//   }

// 	function pressDivide() {
//     operator = "/";
//     updateDisplay(operator);
//   }

//   function calculate() {
// 		let result;
// 		if (operator === "+") {	
// 			result = Number(firstNumber) + Number(secondNumber);
// 		} else if (operator === "-") {
// 			result = Number(firstNumber) - Number(secondNumber);
// 		} else if (operator === "*") {
// 			result = Number(firstNumber) * Number(secondNumber);
// 		} else if (operator === "/") {
// 			result = Number(firstNumber) / Number(secondNumber);
// 		}
//     updateDisplay(result);

//     // reset for next calculation
//     firstNumber = result.toString();
//     secondNumber = "";
//     operator = "";
//   }

//   function clearAll() {
//     firstNumber = "";
//     secondNumber = "";
//     operator = "";
//     updateDisplay("");
//   }

// 	function pressDecimal() {
// 		if (operator === "") {
// 			if (!firstNumber.includes(".")) {		
// 		 firstNumber += ".";
// 			updateDisplay(firstNumber);
// 		}	
// 	} else {
// 		if (!secondNumber.includes(".")) {
// 	secondNumber += ".";		
// 	updateDisplay(secondNumber);
// 	}
// 	}
// }




const hour = new Date().getHours();
let name = "Favour";

if(hour < 12 ){
	alert(`Good morning! ${name}`);
}
else if ( hour < 18 || hour >= 12){
	alert(`Good afternoon! ${name}`);
}
else{
	alert(`Good night! ${name}`);
}