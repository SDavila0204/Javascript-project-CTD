
//function to create a star image
let star;
function preload(){
  star = loadImage('star2.png');
  
}

//size of the canvas
function setup() {
  createCanvas(460, 460);
  
}

//starting point and speed for stars
var x = 0;
var speed = 2;

var X = 280;
var speed2 = 2;

draw = function() {
    //makes background color lilac
  background(200, 120, 200);
    
    //title
  textSize(20);
  fill(0,0,0)
  text("Latin to English", 170, 35);
  text("Quotes", 205, 60);
  
  //makes three stars!! on the left side
  image(star, x, 15, 25, 25);
  image(star, x + 20, 35, 25, 25);
  image(star, x - 20, 35, 25, 25);
 
  if (x < 0) {
     speed = 2;
   } else if (x > 125) {
     speed = -2;
}
  //makes ball move
 x += speed;
  
  
  //makes stars!! on the right
  image(star, X, 15, 25, 25);
  image(star, X + 20, 35, 25, 25);
  image(star, X - 20, 35, 25, 25);
 
  if (X < 320) {
     speed2 = 2;
   } else if (X > 425) {
     speed2 = -2;
}
  //makes ball move
   X += speed2;
  
  //positions for the squares
  var X1 = 40;
  var Y1 = 80;
  var Width = 195;
  var length = 70;
  

  //carpe Diem --> Sieze the day
  if(mouseIsPressed && mouseX >= 50 && mouseX <= 220 && mouseY >= 80 && mouseY <= 150) {
    fill(255, 174, 219); //pink
  } else{
    fill(100,210,200); //teal
  }
  rect(X1, Y1, Width, length);
  rect(X1 + 200, Y1 + 200, Width, length);  
  
  //cogito, ergo sum --> I think, therefore I am
  if(mouseIsPressed && mouseX >= 50 && mouseX <= 220 && mouseY >= 180 && mouseY <= 250) {
    fill(266, 174, 245); //pink 
  } else{
    fill(100,210,200); //teal
  }
  rect(X1, Y1 + 100, Width, length);
  rect(X1 + 200, Y1 + 300, Width, length);
  
  //veni, vidi, vici --> I came, I saw, I conquered
  if(mouseIsPressed && mouseX >=50 && mouseX <= 220 && mouseY >= 280 && mouseY <= 350){
    fill(250, 150, 200); //pink
  } else {
    fill(100,210,200); //teal
  }
  rect(X1, Y1 + 200, Width, length);
  rect(X1 + 200, Y1 + 100, Width, length);
  
  //Dum spiro, spero --> Whilst I breathe, I hope
  if(mouseIsPressed && mouseX >= 50 && mouseX <= 220 && mouseY >= 380 && mouseY <= 450) {
    fill(260, 170, 170); //pink
  }else {
    fill(100,210,200); //teal
  }
  rect(X1, Y1 + 300, Width, length);
  rect(X1 + 200, Y1, Width, length);
  
  //array for Latin
  var Latin = ["      Carpe Diem", "  Cogito, ergo sum", "     veni, vidi, vici", "   Dum spiro, spero"];
  
  //array for English
  var English = ["  whilst I breathe, I hope", "I came, I saw, I conquered", "       Sieze the day", "  I think, therefore I am"];
  
  //array to display all Latin phrases inside boxes
  var latNum = 0;
  while(latNum < Latin.length){
    fill(0,0,0);
    textSize(15);
    text(Latin[latNum], 70, 110 + 102 * latNum);
    latNum++; 
  }
  
  //array to display English phrases
  var engNum = 0;
  while(engNum < English.length) {
    fill(0,0,0);
    textSize(15);
    text(English[engNum], 255, 110+ 102*engNum);
    engNum++;
  }
  
    
}
