/*
  DM3014 Interactive Devices, Bing Heng 2026
  Original code template by Ashley Hi
  Week 10 - Motors & Relays
  Project: motor dance
  ESP32-C3 DC Motor Control
  Start, stop, and change direction of motor.
  Additional Components: 12V DC Motor, 2-Channel 12V Relay Module
  Brief description: The project uses a relay module to change the direction of a DC motor based off the order I determined
  Changes:
  1. Changed the rhythm and timing of the motor direction in loop()
*/

const int R1 = 6; // relay 1: motor terminal A
const int R2 = 7; // relay 2: motor terminal B

void motor(int dir) { 
  digitalWrite(R1, LOW);
  digitalWrite(R2, LOW);
  delay(100); //in milliseconds
  // 0 = stop
  if (dir == 1)  digitalWrite(R1, HIGH); //  1 = clockwise
  if (dir == -1) digitalWrite(R2, HIGH); // -1 = counter-clockwise
}

void setup() {
  pinMode(R1, OUTPUT);
  pinMode(R2, OUTPUT);
  motor(0);
  Serial.begin(115200); //start serial monitor at 115200 baud 
}

void loop() {
  Serial.println("forwards");
  motor(1); 
  delay(2000); //2 second(s)

  Serial.println("reverse");
  motor(-1);
  delay(1000); //1 second(s)

  Serial.println("stop");
  motor(0);
  delay(2000); //2 second(s)

  Serial.println("reverse");
  motor(-1);
  delay(1000); //1 second(s)
  
  Serial.println("forwards");
  motor(1);
  delay(2000); //2 second(s)

  Serial.println("stop");
  motor(0);
  delay(1000); //1 second(s)
}
