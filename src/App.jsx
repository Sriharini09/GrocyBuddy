import { useState, useEffect, useRef } from "react";
import { auth, db } from "./firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc
} from "firebase/firestore";
import logo from "./assets/grocybuddy-logo.png";
import {
  ShoppingBasket, LayoutDashboard, ShoppingCart,
  ChartNoAxesCombined, CalendarDays, Wallet,
  Search, Bell, Plus, Minus, Trash2, Menu,
  Leaf, TrendingDown, IndianRupee, Apple,
  Carrot, Milk, Wheat, Coffee, X
} from "lucide-react";
import "./App.css";


const products = [
  // 1. Vegetables
  { id: 1, name: "Tomato", category: "Vegetables", icon: "🍅", prices: [30, 28, 32] },
  { id: 2, name: "Potato", category: "Vegetables", icon: "🥔", prices: [35, 32, 38] },
  { id: 3, name: "Onion", category: "Vegetables", icon: "🧅", prices: [40, 36, 42] },
  { id: 4, name: "Carrot", category: "Vegetables", icon: "🥕", prices: [45, 40, 48] },
  { id: 5, name: "Beans", category: "Vegetables", icon: "🫘", prices: [50, 45, 55] },
  { id: 6, name: "Cabbage", category: "Vegetables", icon: "🥬", prices: [30, 28, 35] },
  { id: 7, name: "Cauliflower", category: "Vegetables", icon: "🥦", prices: [40, 38, 45] },
  { id: 8, name: "Brinjal", category: "Vegetables", icon: "🍆", prices: [40, 38, 45] },
  { id: 9, name: "Cucumber", category: "Vegetables", icon: "🥒", prices: [35, 32, 40] },
  { id: 10, name: "Beetroot", category: "Vegetables", icon: "🫜", prices: [45, 40, 50] },
  { id: 11, name: "Radish", category: "Vegetables", icon: "🥕", prices: [35, 30, 40] },
  { id: 12, name: "Drumstick", category: "Vegetables", icon: "🥒", prices: [60, 55, 65] },
  { id: 13, name: "Ladies Finger", category: "Vegetables", icon: "🥬", prices: [45, 42, 50] },
  { id: 14, name: "Bitter Gourd", category: "Vegetables", icon: "🥒", prices: [50, 45, 55] },
  { id: 15, name: "Bottle Gourd", category: "Vegetables", icon: "🥒", prices: [35, 32, 40] },
  { id: 16, name: "Pumpkin", category: "Vegetables", icon: "🎃", prices: [30, 28, 35] },
  { id: 17, name: "Green Chilli", category: "Vegetables", icon: "🌶️", prices: [50, 45, 55] },
  { id: 18, name: "Capsicum", category: "Vegetables", icon: "🫑", prices: [60, 55, 65] },
  { id: 19, name: "Spinach", category: "Vegetables", icon: "🥬", prices: [25, 22, 30] },
  { id: 20, name: "Coriander Leaves", category: "Vegetables", icon: "🌿", prices: [15, 12, 18] },
  { id: 21, name: "Mint Leaves", category: "Vegetables", icon: "🌿", prices: [15, 12, 18] },
  { id: 22, name: "Curry Leaves", category: "Vegetables", icon: "🌿", prices: [10, 8, 12] },
  { id: 23, name: "Raw Banana", category: "Vegetables", icon: "🍌", prices: [40, 35, 45] },
  { id: 24, name: "Sweet Potato", category: "Vegetables", icon: "🍠", prices: [45, 40, 50] },
  { id: 25, name: "Mushroom", category: "Vegetables", icon: "🍄", prices: [80, 75, 90] },

  // 2. Fruits
  { id: 26, name: "Apple", category: "Fruits", icon: "🍎", prices: [120, 110, 125] },
  { id: 27, name: "Banana", category: "Fruits", icon: "🍌", prices: [50, 45, 55] },
  { id: 28, name: "Orange", category: "Fruits", icon: "🍊", prices: [80, 75, 85] },
  { id: 29, name: "Mango", category: "Fruits", icon: "🥭", prices: [100, 90, 110] },
  { id: 30, name: "Grapes", category: "Fruits", icon: "🍇", prices: [90, 85, 100] },
  { id: 31, name: "Watermelon", category: "Fruits", icon: "🍉", prices: [40, 35, 45] },
  { id: 32, name: "Papaya", category: "Fruits", icon: "🍈", prices: [50, 45, 55] },
  { id: 33, name: "Pomegranate", category: "Fruits", icon: "❤️", prices: [150, 140, 160] },
  { id: 34, name: "Guava", category: "Fruits", icon: "🍐", prices: [60, 55, 65] },
  { id: 35, name: "Pineapple", category: "Fruits", icon: "🍍", prices: [70, 65, 80] },
  { id: 36, name: "Lemon", category: "Fruits", icon: "🍋", prices: [40, 35, 45] },
  { id: 37, name: "Jackfruit", category: "Fruits", icon: "🍈", prices: [80, 75, 90] },
  { id: 38, name: "Pear", category: "Fruits", icon: "🍐", prices: [130, 120, 140] },
  { id: 39, name: "Strawberry", category: "Fruits", icon: "🍓", prices: [180, 170, 190] },
  { id: 40, name: "Kiwi", category: "Fruits", icon: "🥝", prices: [160, 150, 175] },

  // 3. Dairy and Eggs
  { id: 41, name: "Milk", category: "Dairy", icon: "🥛", prices: [28, 27, 30] },
  { id: 42, name: "Curd", category: "Dairy", icon: "🥣", prices: [35, 32, 38] },
  { id: 43, name: "Butter", category: "Dairy", icon: "🧈", prices: [55, 52, 60] },
  { id: 44, name: "Cheese", category: "Dairy", icon: "🧀", prices: [100, 95, 110] },
  { id: 45, name: "Paneer", category: "Dairy", icon: "🧀", prices: [110, 105, 120] },
  { id: 46, name: "Ghee", category: "Dairy", icon: "🫙", prices: [180, 170, 190] },
  { id: 47, name: "Buttermilk", category: "Dairy", icon: "🥛", prices: [15, 12, 18] },
  { id: 48, name: "Yogurt", category: "Dairy", icon: "🥣", prices: [40, 38, 45] },
  { id: 49, name: "Eggs", category: "Dairy", icon: "🥚", prices: [70, 68, 75] },
  { id: 50, name: "Milk Powder", category: "Dairy", icon: "🥛", prices: [160, 150, 175] },

  // 4. Rice and Grains
  { id: 51, name: "Raw Rice", category: "Grains", icon: "🍚", prices: [55, 52, 58] },
  { id: 52, name: "Basmati Rice", category: "Grains", icon: "🍚", prices: [120, 115, 130] },
  { id: 53, name: "Brown Rice", category: "Grains", icon: "🍚", prices: [90, 85, 100] },
  { id: 54, name: "Ponni Rice", category: "Grains", icon: "🍚", prices: [65, 60, 70] },
  { id: 55, name: "Idli Rice", category: "Grains", icon: "🍚", prices: [50, 48, 55] },
  { id: 56, name: "Wheat Flour", category: "Grains", icon: "🌾", prices: [45, 42, 48] },
  { id: 57, name: "Maida", category: "Grains", icon: "🌾", prices: [40, 38, 45] },
  { id: 58, name: "Ragi", category: "Grains", icon: "🌾", prices: [60, 55, 65] },
  { id: 59, name: "Oats", category: "Grains", icon: "🥣", prices: [100, 95, 110] },
  { id: 60, name: "Corn Flour", category: "Grains", icon: "🌽", prices: [50, 45, 55] },

  // 5. Pulses and Lentils
  { id: 61, name: "Toor Dal", category: "Pulses", icon: "🫘", prices: [110, 105, 115] },
  { id: 62, name: "Moong Dal", category: "Pulses", icon: "🫘", prices: [120, 115, 125] },
  { id: 63, name: "Chana Dal", category: "Pulses", icon: "🫘", prices: [85, 80, 90] },
  { id: 64, name: "Urad Dal", category: "Pulses", icon: "🫘", prices: [130, 125, 140] },
  { id: 65, name: "Masoor Dal", category: "Pulses", icon: "🫘", prices: [100, 95, 110] },
  { id: 66, name: "Green Gram", category: "Pulses", icon: "🫘", prices: [110, 105, 120] },
  { id: 67, name: "Black Chickpeas", category: "Pulses", icon: "🫘", prices: [90, 85, 100] },
  { id: 68, name: "White Chickpeas", category: "Pulses", icon: "🫘", prices: [100, 95, 110] },
  { id: 69, name: "Rajma", category: "Pulses", icon: "🫘", prices: [130, 125, 140] },
  { id: 70, name: "Groundnuts", category: "Pulses", icon: "🥜", prices: [100, 95, 110] },

  // 6. Oils
  { id: 71, name: "Sunflower Oil", category: "Oils", icon: "🫗", prices: [140, 135, 150] },
  { id: 72, name: "Coconut Oil", category: "Oils", icon: "🥥", prices: [160, 155, 170] },
  { id: 73, name: "Groundnut Oil", category: "Oils", icon: "🥜", prices: [180, 175, 190] },
  { id: 74, name: "Olive Oil", category: "Oils", icon: "🫒", prices: [350, 340, 370] },
  { id: 75, name: "Sesame Oil", category: "Oils", icon: "🫗", prices: [200, 190, 210] },
  { id: 76, name: "Mustard Oil", category: "Oils", icon: "🫗", prices: [160, 150, 170] },

  // 7. Spices and Masala
  { id: 77, name: "Turmeric Powder", category: "Spices", icon: "🟡", prices: [40, 38, 45] },
  { id: 78, name: "Chilli Powder", category: "Spices", icon: "🌶️", prices: [55, 50, 60] },
  { id: 79, name: "Coriander Powder", category: "Spices", icon: "🌿", prices: [50, 45, 55] },
  { id: 80, name: "Cumin Seeds", category: "Spices", icon: "🌿", prices: [70, 65, 75] },
  { id: 81, name: "Mustard Seeds", category: "Spices", icon: "🌱", prices: [45, 40, 50] },
  { id: 82, name: "Black Pepper", category: "Spices", icon: "⚫", prices: [90, 85, 100] },
  { id: 83, name: "Cardamom", category: "Spices", icon: "🌿", prices: [180, 170, 190] },
  { id: 84, name: "Cinnamon", category: "Spices", icon: "🪵", prices: [70, 65, 80] },
  { id: 85, name: "Cloves", category: "Spices", icon: "🌿", prices: [100, 95, 110] },
  { id: 86, name: "Garam Masala", category: "Spices", icon: "🫙", prices: [80, 75, 90] },
  { id: 87, name: "Sambar Powder", category: "Spices", icon: "🫙", prices: [60, 55, 70] },
  { id: 88, name: "Rasam Powder", category: "Spices", icon: "🫙", prices: [55, 50, 65] },
  { id: 89, name: "Biryani Masala", category: "Spices", icon: "🫙", prices: [75, 70, 85] },
  { id: 90, name: "Ginger Garlic Paste", category: "Spices", icon: "🫙", prices: [50, 45, 55] },

  // 8. Kitchen Essentials
  { id: 91, name: "Sugar", category: "Essentials", icon: "🍬", prices: [45, 42, 48] },
  { id: 92, name: "Salt", category: "Essentials", icon: "🧂", prices: [25, 22, 28] },
  { id: 93, name: "Jaggery", category: "Essentials", icon: "🟤", prices: [60, 55, 65] },
  { id: 94, name: "Tamarind", category: "Essentials", icon: "🫘", prices: [80, 75, 90] },
  { id: 95, name: "Vermicelli", category: "Essentials", icon: "🍜", prices: [40, 38, 45] },
  { id: 96, name: "Poha", category: "Essentials", icon: "🥣", prices: [50, 45, 55] },
  { id: 97, name: "Papad", category: "Essentials", icon: "🫓", prices: [45, 40, 50] },
  { id: 98, name: "Coconut", category: "Essentials", icon: "🥥", prices: [35, 32, 40] },
  { id: 99, name: "Honey", category: "Essentials", icon: "🍯", prices: [150, 140, 160] },
  { id: 100, name: "Baking Soda", category: "Essentials", icon: "🧂", prices: [30, 28, 35] },

  // 9. Snacks and Bakery
  { id: 101, name: "Bread", category: "Snacks", icon: "🍞", prices: [40, 38, 45] },
  { id: 102, name: "Biscuits", category: "Snacks", icon: "🍪", prices: [30, 28, 35] },
  { id: 103, name: "Cookies", category: "Snacks", icon: "🍪", prices: [60, 55, 65] },
  { id: 104, name: "Potato Chips", category: "Snacks", icon: "🍟", prices: [20, 18, 25] },
  { id: 105, name: "Mixture", category: "Snacks", icon: "🥨", prices: [50, 45, 55] },
  { id: 106, name: "Murukku", category: "Snacks", icon: "🥨", prices: [60, 55, 70] },
  { id: 107, name: "Peanuts Snack", category: "Snacks", icon: "🥜", prices: [40, 35, 45] },
  { id: 108, name: "Cake", category: "Snacks", icon: "🍰", prices: [80, 75, 90] },
  { id: 109, name: "Rusk", category: "Snacks", icon: "🍞", prices: [45, 40, 50] },
  { id: 110, name: "Noodles", category: "Snacks", icon: "🍜", prices: [30, 28, 35] },

  // 10. Beverages
  { id: 111, name: "Tea Powder", category: "Beverages", icon: "🍵", prices: [120, 115, 130] },
  { id: 112, name: "Coffee Powder", category: "Beverages", icon: "☕", prices: [150, 140, 160] },
  { id: 113, name: "Green Tea", category: "Beverages", icon: "🍵", prices: [100, 95, 110] },
  { id: 114, name: "Fruit Juice", category: "Beverages", icon: "🧃", prices: [40, 38, 45] },
  { id: 115, name: "Soft Drink", category: "Beverages", icon: "🥤", prices: [40, 38, 45] },
  { id: 116, name: "Cocoa Powder", category: "Beverages", icon: "🍫", prices: [120, 110, 130] },
  { id: 117, name: "Drinking Water", category: "Beverages", icon: "💧", prices: [20, 18, 25] },
  { id: 118, name: "Health Drink", category: "Beverages", icon: "🥛", prices: [180, 170, 190] },

  // 11. Cleaning and Household
  { id: 119, name: "Bath Soap", category: "Household", icon: "🧼", prices: [35, 32, 40] },
  { id: 120, name: "Washing Powder", category: "Household", icon: "🧺", prices: [90, 85, 100] },
  { id: 121, name: "Dishwash Liquid", category: "Household", icon: "🧴", prices: [100, 95, 110] },
  { id: 122, name: "Toothpaste", category: "Household", icon: "🪥", prices: [60, 55, 70] },
  { id: 123, name: "Shampoo", category: "Household", icon: "🧴", prices: [120, 110, 130] },
  { id: 124, name: "Toilet Cleaner", category: "Household", icon: "🧴", prices: [90, 85, 100] },
  { id: 125, name: "Floor Cleaner", category: "Household", icon: "🧹", prices: [110, 100, 120] },
  { id: 126, name: "Handwash", category: "Household", icon: "🧴", prices: [75, 70, 85] },
  { id: 127, name: "Tissue Paper", category: "Household", icon: "🧻", prices: [50, 45, 55] },
  { id: 128, name: "Garbage Bags", category: "Household", icon: "🗑️", prices: [60, 55, 70] },

  // 12. Personal Care
  { id: 129, name: "Face Wash", category: "Personal Care", icon: "🧴", prices: [120, 110, 135] },
  { id: 130, name: "Body Lotion", category: "Personal Care", icon: "🧴", prices: [150, 140, 160] },
  { id: 131, name: "Hair Oil", category: "Personal Care", icon: "🧴", prices: [90, 85, 100] },
  { id: 132, name: "Toothbrush", category: "Personal Care", icon: "🪥", prices: [30, 28, 35] },
  { id: 133, name: "Deodorant", category: "Personal Care", icon: "🧴", prices: [180, 170, 195] },
  { id: 134, name: "Sanitary Pads", category: "Personal Care", icon: "🛍️", prices: [100, 95, 110] },

  // 13. Frozen and Ready-to-Cook
  { id: 135, name: "Frozen Peas", category: "Frozen Foods", icon: "🫛", prices: [90, 85, 100] },
  { id: 136, name: "Frozen Corn", category: "Frozen Foods", icon: "🌽", prices: [100, 95, 110] },
  { id: 137, name: "French Fries", category: "Frozen Foods", icon: "🍟", prices: [120, 110, 130] },
  { id: 138, name: "Parotta", category: "Frozen Foods", icon: "🫓", prices: [60, 55, 70] },
  { id: 139, name: "Idli Batter", category: "Frozen Foods", icon: "🥣", prices: [50, 45, 55] },
  { id: 140, name: "Dosa Batter", category: "Frozen Foods", icon: "🥣", prices: [55, 50, 60] },

  // 14. Other Grocery Products
  { id: 141, name: "Cornflakes", category: "Breakfast", icon: "🥣", prices: [130, 120, 145] },
  { id: 142, name: "Peanut Butter", category: "Breakfast", icon: "🥜", prices: [180, 170, 195] },
  { id: 143, name: "Jam", category: "Breakfast", icon: "🍓", prices: [100, 95, 110] },
  { id: 144, name: "Dates", category: "Dry Fruits", icon: "🌴", prices: [150, 140, 165] },
  { id: 145, name: "Cashew Nuts", category: "Dry Fruits", icon: "🥜", prices: [250, 240, 270] },
  { id: 146, name: "Almonds", category: "Dry Fruits", icon: "🥜", prices: [300, 290, 320] },
  { id: 147, name: "Raisins", category: "Dry Fruits", icon: "🍇", prices: [140, 130, 150] },
  { id: 148, name: "Walnuts", category: "Dry Fruits", icon: "🥜", prices: [350, 340, 370] },
  { id: 149, name: "Chia Seeds", category: "Dry Fruits", icon: "🌱", prices: [180, 170, 195] },
  { id: 150, name: "Flax Seeds", category: "Dry Fruits", icon: "🌱", prices: [100, 95, 110] },

// 15. Additional Vegetables
{ id: 151, name: "Ash Gourd", category: "Vegetables", icon: "🥬", prices: [35, 32, 40] },
  { id: 152, name: "Cluster Beans", category: "Vegetables", icon: "🫘", prices: [50, 45, 55] },
  { id: 153, name: "Broad Beans", category: "Vegetables", icon: "🫘", prices: [55, 50, 60] },
  { id: 154, name: "Snake Gourd", category: "Vegetables", icon: "🥒", prices: [40, 35, 45] },
  { id: 155, name: "Ridge Gourd", category: "Vegetables", icon: "🥒", prices: [45, 40, 50] },
  { id: 156, name: "Chow Chow", category: "Vegetables", icon: "🥬", prices: [35, 30, 40] },
  { id: 157, name: "Raw Mango", category: "Vegetables", icon: "🥭", prices: [60, 55, 70] },
  { id: 158, name: "Spring Onion", category: "Vegetables", icon: "🌿", prices: [40, 35, 45] },
  { id: 159, name: "Leeks", category: "Vegetables", icon: "🥬", prices: [80, 75, 90] },
  { id: 160, name: "Sweet Corn", category: "Vegetables", icon: "🌽", prices: [40, 35, 45] },

  // 16. Additional Fruits
  { id: 161, name: "Dragon Fruit", category: "Fruits", icon: "🐉", prices: [150, 140, 165] },
  { id: 162, name: "Muskmelon", category: "Fruits", icon: "🍈", prices: [60, 55, 70] },
  { id: 163, name: "Sapota", category: "Fruits", icon: "🍈", prices: [70, 65, 80] },
  { id: 164, name: "Custard Apple", category: "Fruits", icon: "🍏", prices: [100, 90, 110] },
  { id: 165, name: "Plum", category: "Fruits", icon: "🍑", prices: [140, 130, 155] },

   // 17. Additional Pulses and Grains
  { id: 166, name: "Horse Gram", category: "Pulses", icon: "🫘", prices: [90, 85, 100] },
  { id: 167, name: "Black Gram", category: "Pulses", icon: "🫘", prices: [110, 105, 120] },
  { id: 168, name: "White Peas", category: "Pulses", icon: "🫘", prices: [85, 80, 95] },
  { id: 169, name: "Soya Chunks", category: "Pulses", icon: "🫘", prices: [65, 60, 75] },
  { id: 170, name: "Quinoa", category: "Grains", icon: "🌾", prices: [180, 170, 195] },
  { id: 171, name: "Broken Wheat", category: "Grains", icon: "🌾", prices: [55, 50, 65] },
  { id: 172, name: "Semolina", category: "Grains", icon: "🌾", prices: [45, 42, 50] },

   // 18. Additional Kitchen Essentials
  { id: 173, name: "Rice Flour", category: "Essentials", icon: "🌾", prices: [45, 40, 50] },
  { id: 174, name: "Gram Flour", category: "Essentials", icon: "🌾", prices: [65, 60, 75] },
  { id: 175, name: "Arrowroot Powder", category: "Essentials", icon: "🥣", prices: [80, 75, 90] },
  { id: 176, name: "Desiccated Coconut", category: "Essentials", icon: "🥥", prices: [100, 95, 110] },
  { id: 177, name: "Vinegar", category: "Essentials", icon: "🧴", prices: [45, 40, 55] },
  { id: 178, name: "Soya Sauce", category: "Essentials", icon: "🧴", prices: [70, 65, 80] },
  { id: 179, name: "Tomato Ketchup", category: "Essentials", icon: "🍅", prices: [90, 85, 100] },
  { id: 180, name: "Green Chilli Sauce", category: "Essentials", icon: "🌶️", prices: [75, 70, 85] },

  // 19. Baking Products
  { id: 181, name: "Baking Powder", category: "Baking", icon: "🥣", prices: [40, 35, 45] },
  { id: 182, name: "Vanilla Essence", category: "Baking", icon: "🧴", prices: [50, 45, 60] },
  { id: 183, name: "Chocolate Chips", category: "Baking", icon: "🍫", prices: [120, 110, 130] },
  { id: 184, name: "Yeast", category: "Baking", icon: "🥣", prices: [45, 40, 55] },
  { id: 185, name: "Cocoa Butter", category: "Baking", icon: "🧈", prices: [180, 170, 195] },

  // 20. Additional Snacks
  { id: 186, name: "Popcorn", category: "Snacks", icon: "🍿", prices: [50, 45, 60] },
  { id: 187, name: "Nachos", category: "Snacks", icon: "🌮", prices: [60, 55, 70] },
  { id: 188, name: "Dark Chocolate", category: "Snacks", icon: "🍫", prices: [100, 95, 115] },
  { id: 189, name: "Peanut Chikki", category: "Snacks", icon: "🥜", prices: [50, 45, 60] },
  { id: 190, name: "Energy Bar", category: "Snacks", icon: "🍫", prices: [45, 40, 55] },

  // 21. Household and Personal Care
  { id: 191, name: "Fabric Conditioner", category: "Household", icon: "🧴", prices: [120, 110, 135] },
  { id: 192, name: "Mosquito Repellent", category: "Household", icon: "🦟", prices: [100, 95, 115] },
  { id: 193, name: "Air Freshener", category: "Household", icon: "🌸", prices: [130, 120, 145] },
  { id: 194, name: "Aluminium Foil", category: "Household", icon: "📦", prices: [80, 75, 90] },
  { id: 195, name: "Cling Film", category: "Household", icon: "📦", prices: [90, 85, 100] },
  { id: 196, name: "Hair Conditioner", category: "Personal Care", icon: "🧴", prices: [150, 140, 165] },
  { id: 197, name: "Lip Balm", category: "Personal Care", icon: "💄", prices: [80, 75, 90] },
  { id: 198, name: "Cotton Buds", category: "Personal Care", icon: "🧴", prices: [35, 30, 40] },
  { id: 199, name: "Face Cream", category: "Personal Care", icon: "🧴", prices: [140, 130, 155] },
  { id: 200, name: "Shaving Cream", category: "Personal Care", icon: "🧴", prices: [90, 85, 100] }

];


const stores = ["Local Store", "Fresh Mart", "Daily Needs"];

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Grocery Products", icon: ShoppingBasket },
  { name: "Price Comparison", icon: ChartNoAxesCombined },
  { name: "Meal Planner", icon: CalendarDays },
  { name: "Shopping List", icon: ShoppingCart },
  { name: "Budget Tracker", icon: Wallet },
];

function App() {
  const [page, setPage] = useState("Landing");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const loadedUserId = useRef(null);
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("grocybuddy-cart");
  return savedCart ? JSON.parse(savedCart) : [];
});
  const [budget, setBudget] = useState(() => {
  const savedBudget = localStorage.getItem("grocybuddy-budget");
  return savedBudget !== null ? Number(savedBudget) : 2000;
});
  const [mobileMenu, setMobileMenu] = useState(false);
  const [user, setUser] = useState(null);
const [authLoading, setAuthLoading] = useState(true);
const [authError, setAuthError] = useState("");
const [dataLoaded, setDataLoaded] = useState(false);
  
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setAuthLoading(false);
  });

  return unsubscribe;
}, []);



useEffect(() => {
  let cancelled = false;

  loadedUserId.current = null;
  setDataLoaded(false);

  const loadUserData = async () => {
    if (!user) {
      setCart([]);
      setBudget(2000);
      return;
    }

    try {
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (cancelled) return;

      if (userSnap.exists()) {
        const data = userSnap.data();

        setCart(data.cart || []);
        setBudget(data.budget ?? 2000);
      } else {
        setCart([]);
        setBudget(2000);
      }

      loadedUserId.current = user.uid;
      setDataLoaded(true);

    } catch (error) {
      if (!cancelled) {
        console.error("Error loading user data:", error);
      }
    }
  };

  loadUserData();

  return () => {
    cancelled = true;
  };
}, [user]);

  useEffect(() => {
  if (!user || !dataLoaded || loadedUserId.current !== user.uid) {
    return;
  }

  const saveUserData = async () => {
    try {
      const userRef = doc(db, "users", user.uid);

      await setDoc(userRef, {
        cart: cart,
        budget: Number(budget) || 0
      }, { merge: true });

      console.log("User data saved to Firestore");

    } catch (error) {
      console.error("Error saving user data:", error);
    }
  };

  saveUserData();
}, [user, cart, budget, dataLoaded]);
  const handleLogin = async (email, password) => {
  try {
    setAuthError("");

    await signInWithEmailAndPassword(auth, email, password);

    setPage("Dashboard");

  } catch (error) {
    console.log(error);

    if (error.code === "auth/invalid-credential") {
      setAuthError("Incorrect email or password.");
    } else if (error.code === "auth/invalid-email") {
      setAuthError("Please enter a valid email.");
    } else {
      setAuthError("Login failed. Please try again.");
    }
  }
};
const handleRegister = async (name, email, password) => {
  try {
    setAuthError("");

    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(credential.user, {
      displayName: name
    });

    setUser(credential.user);
    setPage("Dashboard");

  } catch (error) {
    console.log(error);

    if (error.code === "auth/email-already-in-use") {
      setAuthError("Email already registered. Please login.");
    } else if (error.code === "auth/weak-password") {
      setAuthError("Password must contain at least 6 characters.");
    } else if (error.code === "auth/invalid-email") {
      setAuthError("Please enter a valid email.");
    } else {
      setAuthError("Registration failed. Please try again.");
    }
  }
};
const handleLogout = async () => {
  try {
    await signOut(auth);
    setUser(null);
    setPage("Landing");
    setAuthError("");
  } catch (error) {
    console.log(error);
    setAuthError("Logout failed. Please try again.");
  }
};
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const budgetValue = Number(budget) || 0;

const spentPercentage = budgetValue > 0
  ? Math.min((total / budgetValue) * 100, 100)
  : 0;

const remaining = budgetValue - total;
  const totalSavings = cart.reduce((sum, item) => {
  const product = products.find(p => p.id === item.id);

  if (!product) return sum;

  const highestPrice = Math.max(...product.prices);

  return sum + (highestPrice - item.price) * item.qty;
}, 0);
  const addToCart = (product) => {
    const cheapest = Math.min(...product.prices);
    setCart(old => {
      const exists = old.find(item => item.id === product.id);
      if (exists) {
        return old.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...old, {
        id: product.id,
        name: product.name,
        icon: product.icon,
        price: cheapest,
        qty: 1
      }];
    });
  };

  const changeQty = (id, amount) => {
    setCart(old => old
      .map(item => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter(item => item.qty > 0)
    );
  };

  const categories = ["All", ...new Set(products.map(p => p.category))];

const filtered = products.filter(p =>
  p.name.toLowerCase().includes(search.toLowerCase()) &&
  (selectedCategory === "All" || p.category === selectedCategory)
);

const ProductCard = ({ product }) => {
  const lowestPrice = Math.min(...product.prices);
  const cheapestIndex = product.prices.indexOf(lowestPrice);

  return (
    <div className="product-card">
      <div className="product-emoji">{product.icon}</div>

      <span className="category">{product.category}</span>

      <h3>{product.name}</h3>

      <p className="price">
        ₹{lowestPrice} <small>/ unit</small>
      </p>

      <p className="saving">
        <TrendingDown size={14} /> Best available price
      </p>

      <div className="store-prices">
        {product.prices.map((price, index) => (
          <div
            key={index}
            className={index === cheapestIndex ? "store-price best-price" : "store-price"}
          >
            <span>{stores[index]}</span>
            <strong>₹{price}</strong>
            {index === cheapestIndex && <small>Best</small>}
          </div>
        ))}
      </div>

      <button className="add-btn" onClick={() => addToCart(product)}>
        <Plus size={16} /> Add to list
      </button>
    </div>
  );
};

  const Dashboard = () => (
    <>
      <div className="welcome">
        <div>
          <p className="eyebrow">YOUR SMART GROCERY COMPANION</p>
          <h1>Good day! Let's save more. 🌿</h1>
          <p>Plan smarter, shop better and eat healthier.</p>
        </div>
        <div className="welcome-art">🛒</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon green"><Wallet /></div>
          <p>Monthly Budget</p>
          <h2>₹{budget}</h2>
          <span>Your spending limit</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange"><ShoppingCart /></div>
          <p>Shopping Total</p>
          <h2>₹{total}</h2>
          <span>{cart.length} different products</span>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue"><Leaf /></div>
          <p>Budget Remaining</p>
          <h2>₹{budget - total}</h2>
          <span>{total <= budget ? "Within your budget" : "Budget exceeded"}</span>
        </div>
      </div>
      <div className="stats-grid">
  <div className="stat-card">
    <div className="stat-icon green">
      <ShoppingBasket />
    </div>
    <p>Total Products Available</p>
    <h2>{products.length}</h2>
    <span>Grocery catalogue</span>
  </div>

  <div className="stat-card">
    <div className="stat-icon orange">
      <ShoppingCart />
    </div>
    <p>Total Items in Cart</p>
    <h2>{cart.reduce((sum, item) => sum + item.qty, 0)}</h2>
    <span>{cart.length} different products</span>
  </div>

  <div className="stat-card">
    <div className="stat-icon blue">
      <TrendingDown />
    </div>
    <p>Estimated Savings</p>
    <h2>₹{totalSavings}</h2>
    <span>By choosing lower prices</span>
  </div>
</div>
      <div className="budget-card">
        <h2>Monthly Spending Overview 📊</h2>

        <p>Track your grocery budget usage.</p>

        <div className="budget-summary">
          <div>
            <span>Amount Spent</span>
            <b>₹{total}</b>
          </div>

          <div>
            <span>Remaining</span>
            <b>₹{remaining}</b>
          </div>
        </div>

        <div className="progress-track">
          <div
            style={{
              width: `${spentPercentage}%`,
              background: "#15966b"
            }}
          />
        </div>

        <p className="budget-hint">
          {Math.round(spentPercentage)}% of your budget used
        </p>
      </div>
      <div className="section-heading">
        <div><h2>Popular groceries</h2><p>Affordable choices for your family</p></div>
        <button className="text-btn" onClick={() => setPage("Grocery Products")}>View all →</button>
      </div>
      <div className="products-grid">
        {products.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      <div className="tip-card">
        <span>💡</span>
        <div><h3>Smart shopping tip</h3>
        <p>Compare prices before purchasing to make the most of your grocery budget.</p></div>
      </div>
    </>
  );

  const GroceryPage = () => (
    <>
      <div className="page-heading">
        <h1>Grocery Products 🥦</h1>
        <p>Find affordable everyday essentials.</p>
      </div>
      <div className="search-box">
        <Search size={19} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search groceries..." />
      </div>
      <div className="category-filter">
  <label>Choose Category: </label>

  <select
    value={selectedCategory}
    onChange={e => setSelectedCategory(e.target.value)}
  >
    {categories.map(category => (
      <option key={category} value={category}>
        {category}
      </option>
    ))}
  </select>
</div>
      <div className="products-grid">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      {filtered.length === 0 && <p>No products found.</p>}
    </>
  );

  const ComparisonPage = () => (
    <>
      <div className="page-heading">
        <h1>Price Comparison 📊</h1>
        <p>Compare grocery prices across different stores.</p>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr>
            <th>Product</th>
            {stores.map(s => <th key={s}>{s}</th>)}
            <th>Best Price</th>
            <th>Cheapest Store</th>
          </tr></thead>
          <tbody>
  {products.map(p => {
    const bestPrice = Math.min(...p.prices);
    const bestIndex = p.prices.indexOf(bestPrice);
    const bestStore = stores[bestIndex];

    return (
      <tr key={p.id}>
        <td>{p.icon} {p.name}</td>

        {p.prices.map((price, i) => (
          <td
            key={i}
            className={price === bestPrice ? "best-price" : ""}
          >
            ₹{price}
          </td>
        ))}

        <td className="best-price">
          ₹{bestPrice}
        </td>

        <td className="best-price">
          {bestStore}
        </td>
      </tr>
    );
  })}
</tbody>
        </table>
      </div>
      <p className="demo-note">Demo prices for project demonstration. Not live store prices.</p>
    </>
  );

  const MealPage = () => (
    <>
      <div className="page-heading">
        <h1>Weekly Meal Planner 🍽️</h1>
        <p>Simple meal ideas that help you plan your grocery budget.</p>
      </div>
      <div className="meal-grid">
        {[
          ["Monday", "🥣", "Idli & Sambar", "Rice, lentils, vegetables"],
          ["Tuesday", "🍚", "Vegetable Rice", "Rice, carrot, beans"],
          ["Wednesday", "🥞", "Dosa & Chutney", "Rice, urad dal, coconut"],
          ["Thursday", "🥗", "Vegetable Upma", "Rava, vegetables"],
          ["Friday", "🍲", "Dal Rice", "Rice, dal, tomato"],
          ["Saturday", "🥘", "Chapati & Kurma", "Wheat flour, vegetables"],
          ["Sunday", "🍛", "Lemon Rice", "Rice, lemon, peanuts"],
        ].map(([day, emoji, meal, ingredients]) => (
          <div className="meal-card" key={day}>
            <span>{emoji}</span><div><small>{day}</small>
            <h3>{meal}</h3><p>{ingredients}</p></div>
          </div>
        ))}
      </div>
      <div className="tip-card"><span>🌱</span>
        <div><h3>Eat healthy, spend wisely</h3>
        <p>Choose seasonal vegetables and use ingredients across multiple meals.</p></div>
      </div>
    </>
  );

  const ShoppingPage = () => (
    <>
      <div className="page-heading">
        <h1>My Shopping List 🛒</h1>
        <button
  className="clear-btn"
  onClick={() => setCart([])}
  disabled={cart.length === 0}
>
  <Trash2 size={15} /> Clear Shopping List
</button>
        <p>Manage your grocery purchases in one place.</p>
      </div>
      <div className="list-card">
        {cart.length === 0 ? (
          <div className="empty-state"><ShoppingBasket size={45}/>
            <h3>Your shopping list is empty</h3>
            <p>Add products to start planning your shopping.</p>
            <button className="add-btn" onClick={() => setPage("Grocery Products")}>Browse groceries</button>
          </div>
        ) : (
          <>
            {cart.map(item => (
              <div className="cart-row" key={item.id}>
                <span className="cart-emoji">{item.icon}</span>
                <div className="cart-info">
  <b>{item.name}</b>

  <small>₹{item.price} each</small>

  <small className="green-text">
  You save ₹{
    (() => {
      const product = products.find(p => p.id === item.id);
      if (!product) return 0;

      return (Math.max(...product.prices) - item.price) * item.qty;
    })()
  }
</small>
</div>
                <div className="quantity">
                  <button onClick={() => changeQty(item.id, -1)}><Minus size={14}/></button>
                  {item.qty}
                  <button onClick={() => changeQty(item.id, 1)}><Plus size={14}/></button>
                </div>
                <b>₹{item.price * item.qty}</b>
                <button className="delete-btn" onClick={() => setCart(old => old.filter(x => x.id !== item.id))}><Trash2 size={17}/></button>
              </div>
            ))}
            <div className="cart-total"><span>Total estimated cost</span><strong>₹{total}</strong></div>
            <div className="tip-card">
  <span>💰</span>
  <div>
    <h3>You are saving ₹{totalSavings}!</h3>
    <p>
      Estimated savings compared with the highest listed store prices.
    </p>
  </div>
</div>
          </>
        )}
      </div>
    </>
  );

  const BudgetPage = () => (
    <>
      <div className="page-heading">
        <h1>Budget Tracker 💰</h1>
        <p>Keep track of your grocery spending.</p>
      </div>
      <div className="budget-card">
        <span>Set your grocery budget</span>
        <div className="budget-input">
          <IndianRupee size={20}/>
          <input type="number" min="0" value={budget}
            onChange={e =>
  setBudget(e.target.value === "" ? "" : Math.max(0, Number(e.target.value)))
}/>
        </div>
        <div className="budget-summary">
          <div><span>Budget</span><b>₹{budget}</b></div>
          <div><span>Shopping total</span><b>₹{total}</b></div>
          <div><span>Remaining</span><b className={budget - total < 0 ? "red-text" : "green-text"}>₹{budget-total}</b></div>
        </div>
        <div className="progress-track"><div style={{width: `${budget > 0 ? Math.min(total / budget * 100, 100) : 0}%`}} /></div>
        <p className="budget-hint">{budget > 0 ? Math.round(total / budget * 100) : 0}% of your budget used</p>
        {budget > 0 && total > budget && (
  <div className="budget-warning">
    ⚠️ Budget exceeded by ₹{total - budget}!
    Try reducing your shopping expenses.
  </div>
)}

{budget > 0 && total <= budget && (
  <div className="budget-success">
    ✅ You are within your grocery budget!
  </div>
)}
      </div>
    </>
  );
  const LandingPage = () => (
  <div className="landing-page">
    <img src={logo} alt="GrocyBuddy Logo" className="landing-logo" />

    <h1>Welcome to GrocyBuddy!</h1>

    <p>
      Your smart grocery companion for affordable shopping
      and healthy meal planning.
    </p>

    <div className="landing-buttons">
      <button onClick={() => setPage("Login")}>
        Login
      </button>

      <button onClick={() => setPage("Register")}>
        Create Account
      </button>
    </div>

    <button className="guest-btn" onClick={() => setPage("Dashboard")}>
      Explore Dashboard →
    </button>
  </div>
);
  
const LoginPage = () => (
  <div className="auth-page">
    <div className="auth-card">
      <img src={logo} alt="GrocyBuddy" className="auth-logo" />
      <h1>Welcome Back!</h1>
      <p>Login to continue your smart grocery journey.</p>

      <form onSubmit={(e) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  handleLogin(
    formData.get("email").trim(),
    formData.get("password")
  );
}}>
        <label>Email Address</label>
        <input
  name="email"
  type="email"
  placeholder="Enter your email"
  required
/>

        <label>Password</label>
        <input
  name="password"
  type="password"
  placeholder="Enter your password"
  required
/>
{authError && (
  <p style={{ color: "red" }}>{authError}</p>
)}

        <button type="submit" className="auth-submit">Login</button>
      </form>

      <p className="auth-switch">
        Don't have an account?
        <button onClick={() => setPage("Register")}> Register</button>
      </p>

      <button className="back-btn" onClick={() => setPage("Landing")}>
        ← Back to Home
      </button>
    </div>
  </div>
);

const RegisterPage = () => (
  <div className="auth-page">
    <div className="auth-card">
      <img src={logo} alt="GrocyBuddy" className="auth-logo" />
      <h1>Create Account</h1>
      <p>Join GrocyBuddy and start saving today!</p>

      <form onSubmit={(e) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (password !== confirmPassword) {
    setAuthError("Passwords do not match.");
    return;
  }

  handleRegister(name, email, password);
}}>
        <label>Full Name</label>
        <input
  name="name"
  type="text"
  placeholder="Enter your name"
  required
/>

        <label>Email Address</label>
        <input
  name="email"
  type="email"
  placeholder="Enter your email"
  required
/>

        <label>Password</label>
        <input
  name="password"
  type="password"
  placeholder="Create password"
  minLength="6"
  required
/>

        <label>Confirm Password</label>
        <input
  name="confirmPassword"
  type="password"
  placeholder="Confirm password"
  minLength="6"
  required
/>
{authError && (
  <p style={{ color: "red" }}>{authError}</p>
)}

        <button type="submit" className="auth-submit">Create Account</button>
      </form>

      <p className="auth-switch">
        Already have an account?
        <button onClick={() => setPage("Login")}> Login</button>
      </p>

      <button className="back-btn" onClick={() => setPage("Landing")}>
        ← Back to Home
      </button>
    </div>
  </div>
);

  
const pages = {
  Landing: LandingPage,
  Login: LoginPage,
  Register: RegisterPage,
  Dashboard: Dashboard,
  "Grocery Products": GroceryPage,
  "Price Comparison": ComparisonPage,
  "Meal Planner": MealPage,
  "Shopping List": ShoppingPage,
  "Budget Tracker": BudgetPage
};


  
return ["Landing", "Login", "Register"].includes(page) ? (
  <>
    {page === "Landing" && LandingPage()}
{page === "Login" && LoginPage()}
{page === "Register" && RegisterPage()}
  </>
) : (
  <div className="app-layout">

      {mobileMenu && <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />}
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-icon"><ShoppingBasket /></div>
          <div><h2>GrocyBuddy</h2><small>SMART GROCERY</small></div>
          <button className="close-menu" onClick={() => setMobileMenu(false)}><X/></button>
        </div>
        <p className="nav-label">MENU</p>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return <button key={item.name}
              className={`nav-item ${page === item.name ? "active" : ""}`}
              onClick={() => {setPage(item.name);setMobileMenu(false);}}>
              <Icon size={19}/><span>{item.name}</span>
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom"><div className="help-icon">💚</div>
          <b>Shop smarter!</b><p>Save money, eat healthy.</p>
        </div>
      </aside>

      <main className="main-area">
       <header className="topbar">
  <button
    className="menu-btn"
    onClick={() => setMobileMenu(true)}
  >
    <Menu />
  </button>

  <div className="top-actions">
    <div className="user-avatar">
      {(user?.displayName || user?.email || "S")
        .charAt(0).toUpperCase()}
    </div>

    <div className="user-details">
      <b>{user?.displayName || "My Account"}</b>
      <small>{user?.email || "Welcome to GrocyBuddy"}</small>
    </div>

    <button className="back-btn" onClick={handleLogout}>
  Logout
</button>
  </div>
</header>
        <div className="content">
  {pages[page]()}
</div>
        <footer>© 2027 GrocyBuddy · Smart shopping for every family 💚</footer>
      </main>
    </div>
  );
}

export default App;
