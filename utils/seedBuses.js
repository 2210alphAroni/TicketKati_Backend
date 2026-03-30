const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Bus = require('../models/Bus');
const connectDB = require('../config/db');

const buses = [
  { name: 'Drutogami Express', nameBn: 'দ্রুতগামী এক্সপ্রেস', type: 'AC', color: '#E8242A', rating: 4.5, totalSeats: 40, perSeatPrice: 350, amenities: ['AC', 'WiFi', 'USB Charging', 'Recliner Seat'], routes: ['dhaka', 'gazipur', 'tangail', 'sirajganj', 'bogura', 'rangpur'], schedule: ['06:00', '08:00', '10:00', '14:00', '18:00', '22:00'], description: 'Premium AC service with modern amenities' },
  { name: 'Rajib Paribahan', nameBn: 'রাজিব পরিবহন', type: 'Non-AC', color: '#1A8A4A', rating: 4.2, totalSeats: 44, perSeatPrice: 200, amenities: ['Fan', 'Comfortable Seat', 'Luggage Space'], routes: ['dhaka', 'narayanganj', 'cumilla', 'chittagong'], schedule: ['07:00', '09:30', '12:00', '15:00', '20:00'], description: 'Reliable and affordable inter-city service' },
  { name: 'Hanif Enterprise', nameBn: 'হানিফ এন্টারপ্রাইজ', type: 'AC', color: '#F5A623', rating: 4.7, totalSeats: 40, perSeatPrice: 500, amenities: ['AC', 'WiFi', 'USB Charging', 'Blanket', 'Snacks'], routes: ['dhaka', 'sylhet', 'moulvibazar'], schedule: ['07:30', '10:00', '13:00', '17:00', '22:30'], description: "Bangladesh's most trusted long-route bus service" },
  { name: 'Dhaka-Tangail Bhuyapuri', nameBn: 'ঢাকা-টাঙ্গাইল ভূয়াপুরী', type: 'Non-AC', color: '#3B82F6', rating: 3.9, totalSeats: 44, perSeatPrice: 150, amenities: ['Fan', 'Economy Seat'], routes: ['dhaka', 'gazipur', 'tangail', 'mymensingh'], schedule: ['06:30', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00'], description: 'Frequent daily service on Dhaka-Tangail route' },
  { name: 'Sirajganj Travel', nameBn: 'সিরাজগঞ্জ ট্রাভেল', type: 'AC', color: '#8B5CF6', rating: 4.3, totalSeats: 40, perSeatPrice: 320, amenities: ['AC', 'Recliner Seat', 'USB Charging', 'Water Bottle'], routes: ['dhaka', 'gazipur', 'tangail', 'sirajganj', 'pabna'], schedule: ['06:00', '09:00', '12:00', '15:00', '19:00', '22:00'], description: 'Comfortable North Bengal connectivity' },
  { name: 'Lalmonirhat Express', nameBn: 'লালমনিরহাট এক্সপ্রেস', type: 'AC', color: '#EC4899', rating: 4.1, totalSeats: 40, perSeatPrice: 600, amenities: ['AC', 'Blanket', 'Pillow', 'USB Charging', 'Recliner'], routes: ['dhaka', 'gazipur', 'tangail', 'sirajganj', 'bogura', 'rangpur', 'lalmonirhat'], schedule: ['08:00', '14:00', '21:00'], description: 'Overnight comfort service to far north' },
  { name: 'Comilla Travel', nameBn: 'কুমিল্লা ট্রাভেল', type: 'Non-AC', color: '#14B8A6', rating: 4.0, totalSeats: 44, perSeatPrice: 180, amenities: ['Fan', 'Comfortable Seat', 'Luggage'], routes: ['dhaka', 'narayanganj', 'cumilla', 'feni'], schedule: ['06:00', '07:30', '09:00', '11:00', '13:00', '15:00', '17:00', '19:00'], description: 'Quick and frequent Dhaka-Comilla runs' },
  { name: "Cox's Bazar Sleeper Coach", nameBn: 'কক্সবাজার স্লিপার কোচ', type: 'Sleeper', color: '#F97316', rating: 4.8, totalSeats: 28, perSeatPrice: 900, amenities: ['AC', 'Sleeper Berth', 'Curtain', 'USB Charging', 'Blanket', 'Pillow', 'Snacks'], routes: ['dhaka', 'chittagong', 'coxsbazar'], schedule: ['21:00', '22:00', '23:00'], description: 'Luxury sleeper berths for overnight travel' },
];

const seedBuses = async () => {
  await connectDB();
  await Bus.deleteMany();
  await Bus.insertMany(buses);
  console.log('✅ Buses seeded successfully!');
  process.exit();
};

seedBuses();
