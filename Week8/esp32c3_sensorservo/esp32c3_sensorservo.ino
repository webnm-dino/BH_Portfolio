/*
  DM3014 Interactive Devices, Bing Heng 2026
  Original code template by Ashley Hi
  Week 8 - Microcontrollers & Sensors
  Project name: Servo Control with Sensor Distance
  Brief description: A sensor detects the distance of mainly my hand and changes the servo motor's angle accordingly.

  -- Changes made:
  -- 1. Added an additional threshold for another servo motor's position
*/

//Servo library for ESP32
#include <ESP32Servo.h>

// Define Servo Pin
#define SERVO_PIN 7

// Define Sensor Pins and Thresholds
#define TRIG_PIN  3
#define ECHO_PIN  4
#define DISTANCE_THRESHOLD_1  10 //value units in cm
#define DISTANCE_THRESHOLD_2  50 //value units in cm

// Create Servo Object
Servo servo;

// Sensor Variables
float duration_us, distance_cm;

void setup() {
  // Setup serial monitor
  Serial.begin(115200);

  //Setup sensor
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  // Setup servo
  ESP32PWM::allocateTimer(0);
	ESP32PWM::allocateTimer(1);
	ESP32PWM::allocateTimer(2);
	ESP32PWM::allocateTimer(3);
	servo.setPeriodHertz(50);
	servo.attach(SERVO_PIN, 500, 2000);
  servo.write(0);

  pinMode(8, OUTPUT);
}

void loop() {
  //Sensor & servo output
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  duration_us = pulseIn(ECHO_PIN, HIGH);
  distance_cm = 0.017 * duration_us;
  if (distance_cm < DISTANCE_THRESHOLD_1) {
    servo.write(180); //servo rotation variable
    digitalWrite(8, HIGH);
  
  } else if(distance_cm > DISTANCE_THRESHOLD_2){ 
    servo.write(40); //servo rotation variable
    digitalWrite(8, LOW);

  } else {
    servo.write(0); //servo rotation variable
    digitalWrite(8, LOW);
  } 
  // Serial monitor output
  Serial.print("Distance: ");
  Serial.print(distance_cm);
  Serial.println(" cm");

  delay(500);
}