//Daniel Irala
// SS7_DanielI
//All of the planets in our solar system (Pluto is added even though its not one of the major planet, it is considered a dwarf planet. :p)

let planetsX = [];
let planetsY = [];
let planetColors = [];
let img;
let planetAmt = 50;
let planetSizes = []
let planets = []
let planetimages = []

function preload(){
img = loadImage('image/space.jpg')
planetimages.push(loadImage("image/venus.png"));
planetimages.push(loadImage ("image/saturn.jpg"));
planetimages.push(loadImage("image/jupiter.jpg"));
planetimages.push(loadImage("image/neptune.png"));
planetimages.push(loadImage("image/mars.png"));
planetimages.push(loadImage("image/mercury.png"));
planetimages.push(loadImage("image/uranus.png"));
planetimages.push(loadImage("image/pluto.png"));
}


function setup() {
  createCanvas(800, 800);
  for (let i = 0; i < planetAmt; i++) {
    let x = random (width);
    let y = random(height);
    let size = random (15, 185);
    let color = [random (255), random(255), random(255), 50];
    let imgplanet = planetimages[i%planetimages.length]
    planets.push(new Planet(x, y, size, color, imgplanet));
  }

  //print (ball.x, ball.y, ball.size);
}

function draw() {
  background(img);
  for (let i = 0; i < planetAmt; i++) {
    planets [i].show();
    planets [i].move();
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

