// Daniel Irala
// FINAL-WIP1-DanielI 
// HAVE 3-4 PLANETS MOVING AROUND IN THE MAIN STAGE.
// TEXT DISPLAYS "CLICK ON A PLANET TO LEARN MORE INFO. PRESS 'R' TO RETURN"
// ONCE PLANET IS CLICKED ON. FACTS ON THAT INDIVIDUAL PLANET IS DISPLAYED. 

let planetsX = [];
let planetsY = [];
let planetColors = [];
let img;
let planetAmt = 3;
let planetSizes = []
let planets = []
let planetimages = []

let fact = ""; 
let fontX;
let fontY;
let state = 1;
let stage2Img;

let facts = ["Mars Fact", "Saturn Fact", "Neptune Fact"]

function stage2(){
background(stage2Img);

textFont ("Arial");
fill ("white");
  text(fact, 50, 150);
}

function keyPressed(){
  if (key==='r'){
    state=1;
  }
}






function preload(){
img = loadImage('image/space.jpg')
planetimages.push(loadImage("image/mars.png"));
planetimages.push(loadImage ("image/saturn.jpg"));
planetimages.push(loadImage("image/neptune.png"));
stage2Img = loadImage ('image/space2.jpeg')
}

function setup() {
  createCanvas(800, 800);
  for (let i = 0; i < planetAmt; i++) {
    let x = random (300,600);
    let y = random(300,600);
    let size = random (15, 185);
    let color = [random (255), random(255), random(255), 50];
    let imgplanet = planetimages[i%planetimages.length]
    planets.push(new Planet(x, y, size, color, imgplanet));
  }

  //print (ball.x, ball.y, ball.size);
}
function mousePressed(){
  for (let i = 0; i < planetAmt; i++) {
   
    if ((abs (mouseX-planets[i].x))<= 50 && (abs (mouseY-planets[i].y) <= 50)){

      state =2;
      fact=facts[i]
    }
  }
}

function stage1() {
  background(img);
  for (let i = 0; i < planetAmt; i++) {
    planets [i].show();
    planets [i].move();
  }

}
function draw() {
  if (state === 1){
    stage1();
  }
  if (state === 2){
    stage2();
  }
 
  /*
  fill ("blue");
  ellipse (ball.x, ball.y, ball.size);
  ellipse (ball2.x, ball2.y, ball2.size);
  ball.x += random (-5, 5); */
}
class Planet {
  //SIMILAR TO "SETUP" FUNCTION, initializing values/attributes
  constructor(tempX, tempY, tempSize, tempColor, tempImg) {
    this.x = tempX;
    this.y = tempY;
    this.size = tempSize;
    this.color = tempColor;
    this.img = tempImg;
  }

  //NOTE: not including the word "function"
  show() {
    image(this.img, this.x, this. y, this. size, this. size);
  
  }

  move() {
    this.x += random(-5, 5);
    this.y += random(-5, 5);
  }

}
