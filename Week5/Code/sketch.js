/* DM3014 Interactive Devices, Bing Heng 2026
 * Week 5 - Computer Vision
 * Project: Shrek Vision
 * Original code template by Ashley Hi
 * Original Shrek image: https://en.wikipedia.org/wiki/Shrek_%28character%29
 * Brief Description: Computer vision detects movement through the webcam and displays a grid of shapes with shreks for a small duration before disappearing
 * Changes made:
 * 1. Added shrek image
 * 2. Changed the shape of the points to be shrek images alongside ellipses
 * 3. Changed the color of the points to be a gradient from gold to dark blue / purple
 */

var camera;
var prevImg;
var currImg;
var diffImg;
var spotImg;
var threshold = 0.110; // sensitivity in decimal (0 - 1)
var grid;
let img;


function preload(){
  img = loadImage("shrek.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  camera = createCapture(VIDEO, { flipped: true }); 
  camera.hide(); // hide additional camera screen

  grid = new Grid(1280, 720); // Grid dimension of 1280 x 720px
}

function draw() {
  background(120);
  image(camera, 0, 0, 1280, 720);
  camera.loadPixels();

  var smallW = camera.width / 4; //reduce image data size to 1/4
  var smallH = camera.height / 4; //reduce image data size to 1/4

  currImg = createImage(smallW, smallH); //store image data for current frame
  currImg.copy(camera, 0, 0, camera.width, camera.height, 0, 0, smallW, smallH);
  currImg.filter("gray"); //gray filter for better detection in position (cut out colours)
  currImg.filter("blur", 2);

  diffImg = createImage(smallW, smallH); //store image data for comparison with current frame

  spotImg = createImage(smallW / 2, smallH / 2); 
  spotImg.copy(
    camera,
    0,
    0,
    camera.width,
    camera.height,
    0,
    0,
    smallW / 2,
    smallH / 2
  );
  spotImg.filter("gray");

  if (typeof prevImg !== "undefined") {
    currImg.loadPixels();
    prevImg.loadPixels();
    diffImg.loadPixels();
    spotImg.loadPixels();

    for (var x = 0; x < currImg.width; x += 1) {
      for (var y = 0; y < currImg.height; y += 1) {
        var index = (x + y * currImg.width) * 4;
        var redCurr = currImg.pixels[index];
        var redPrev = prevImg.pixels[index];
        var d = abs(redCurr - redPrev);

        diffImg.pixels[index + 0] = d;
        diffImg.pixels[index + 1] = d;
        diffImg.pixels[index + 2] = d;
        diffImg.pixels[index + 3] = 255;
      }
    }

    diffImg.updatePixels();
  }

  prevImg = createImage(smallW, smallH);
  prevImg.copy(
    currImg,
    0,
    0,
    currImg.width,
    currImg.height,
    0,
    0,
    smallW,
    smallH
  );

  diffImg.filter("threshold", threshold); //filter to detect movement from threshold

  image(currImg, 1280, 0);
  image(diffImg, 1280, currImg.height);

  grid.update(diffImg);
}

function mousePressed() {
  threshold = map(mouseX, 0, 1280, 0, 1);
  console.log(threshold);
}

var Grid = function (_w, _h) { // Grid system (space + dimensions of grid)
  this.diffImg = 0;
  this.noteWidth = 10; // Spacing between points 
  this.worldWidth = _w;
  this.worldHeight = _h;
  this.numOfNotesX = int(this.worldWidth / this.noteWidth);
  this.numOfNotesY = int(this.worldHeight / this.noteWidth);
  this.arrayLength = this.numOfNotesX * this.numOfNotesY;
  this.noteStates = [];
  this.noteStates = new Array(this.arrayLength).fill(0);
  this.colorArray = [];
  console.log(this);
  console.log(_w, _h);

  for (var i = 0; i < this.arrayLength; i++) {
    this.colorArray.push(
      lerpColor(color(218, 165, 32, 150), color(72, 61, 139, 150), 0.0009 * i) // Gradient from gold to dark blue / purple
    );
  }

  this.update = function (_img) { //detect change in movement and update grid points
    this.diffImg = _img;
    this.diffImg.loadPixels();

    for (var x = 0; x < this.diffImg.width; x += 1) {
      for (var y = 0; y < this.diffImg.height; y += 1) {
        var index = (x + y * this.diffImg.width) * 4;
        var state = diffImg.pixels[index + 0];

        if (state == 255) {
          var screenX = map(x, 0, this.diffImg.width, 0, this.worldWidth);
          var screenY = map(y, 0, this.diffImg.height, 0, this.worldHeight);
          var noteIndexX = int(screenX / this.noteWidth);
          var noteIndexY = int(screenY / this.noteWidth);
          var noteIndex = noteIndexX + noteIndexY * this.numOfNotesX;
          this.noteStates[noteIndex] = 1;
        }
      }
    }

    for (var i = 0; i < this.arrayLength; i++) { //array for grid points to appear and disappear based on movement
      this.noteStates[i] -= 0.09; // Duration for point to stay on screen in decimal (0 - 1, lower = longer) 
      this.noteStates[i] = constrain(this.noteStates[i], 0, 1);
    }
    this.draw();
  };

  this.draw = function () {
    push();
    noStroke();
    for (var x = 0; x < this.numOfNotesX / 2; x++) {
      for (var y = 0; y < this.numOfNotesY / 2; y++) {
        var posX = this.noteWidth / 2 + 2 * x * this.noteWidth;
        var posY = this.noteWidth / 2 + 2 * y * this.noteWidth;
        var noteIndex = x + y * this.numOfNotesX;

        if (this.noteStates[noteIndex] > 0) {
          fill(this.colorArray[noteIndex]); //Colour of point based on gradient array
          ellipse(posX, posY, camera.width / 20, camera.height / 20); // shape of point
          image(img, posX, posY, camera.width / 20, camera.height / 20); //image on top of point
        }
      }
    }
    pop();
  };
};
