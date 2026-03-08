let canvas = document.getElementById("canvas");

let context = canvas.getContext("2d");

canvas.style.background = 'lightblue';
canvas.style.border = '1px solid black';
canvas.style.borderRadius = '200px';

// const windowWidth = window.innerWidth;
// const windowHeight = window.innerHeight;

// canvas.width = windowWidth;
// canvas.height = windowHeight;

context.fillStyle = "white";
context.strokeStyle = 'white';

// context.fillRect(0, 0, 100, 100); // rectangle
// context.fillRect(500, 100, 100, 100);

/*
context.beginPath();
context.moveTo(50,100); // start a draw; stroke method
context.lineTo(100,50);
context.lineTo(50,100);
context.lineTo(100,100);
context.fill();
context.stroke();
*/

context.beginPath();
context.arc(200,260, 40, 0, Math.PI * 2);
context.fill();
context.stroke();

/*
context.beginPath();
context.arc(140,150, 20, 0,7);
context.stroke();

context.beginPath();
context.rect(100,100,200,200);
context.lineWidth = 10;
context.fillStyle = "red";
context.strokeStyle = 'yellow';
context.fill();
context.stroke();
*/

context.beginPath();
context.arc(200,350,50,0,Math.PI * 2);
context.fillStyle = 'white';
context.fill();
context.stroke();

/*
context.beginPath();
context.rect(100,100,50,50);
context.fill();
context.stroke();
*/

context.beginPath();
context.arc(200,200,20,0, Math.PI * 2);
context.fill();
context.stroke();

context.beginPath();
context.rect(175,180,50,10);
context.stroke();
context.fillStyle = 'black';
context.fill();
context.stroke();

context.beginPath();
context.rect(185,160, 30, 20);
context.strokeStyle = 'black';
context.fill();
context.stroke();

context.beginPath();
context.moveTo(240,250);
context.lineTo(280,300);
context.lineTo(320,290);
context.stroke();

context.beginPath();
context.moveTo(160,250);
context.lineTo(130,290);
context.lineTo(100,280);
context.stroke();

context.beginPath();
context.arc(200,240,5,0,Math.PI * 2);
context.fillStyle = 'orange';
context.strokeStyle = 'white';
context.fill();
context.stroke();

context.beginPath();
context.arc(200,280,5,0,Math.PI * 2);
context.fill();
context.stroke();

context.beginPath();
context.arc(200,260,5,0,Math.PI * 2);
context.fill();
context.stroke();

context.beginPath();