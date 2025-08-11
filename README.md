# Hospital Unit & Patient Flow Tracker

## Setup

1. Clone or unzip project folder
2. Run `npm install` or `yarn` to install dependencies
3. Replace `firebaseConfig.js` in `./firebaseConfig.js` with your Firebase project credentials
4. Run `npm start` or `expo start` to launch the app

## Features

- Unit selection screen with React Navigation
- Unit dashboard with room cards and status icons
- Filter rooms by patient statuses with legend bar
- Real-time updates with Firestore

## Dependencies

- React Native & Expo
- React Navigation (native stack)
- Firebase Firestore
- react-native-vector-icons

---

## GitHub Repository Setup

1. Create a new repository on GitHub (e.g., `hospital-unit-patient-flow-tracker`).
2. Clone the repository locally:
   ```
   git clone https://github.com/yourusername/hospital-unit-patient-flow-tracker.git
   ```
3. Copy the project files into the cloned folder.
4. Commit and push:
   ```
   git add .
   git commit -m "Initial commit with React Native app"
   git push origin main
   ```

---

## Firebase Setup & Seeding

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable Firestore Database.
3. Update `firebaseConfig.js` with your Firebase project credentials.
4. To seed the initial data (units and rooms), run the seed script:

   ```js
   // In your app or in a separate Node.js script, import and run:
   import { seedRooms } from './utils/seedRooms';

   seedRooms().then(() => console.log('Firebase seeding complete!')).catch(console.error);
   ```

---

## Notes

- The seeding script will create two units: Surgical Unit (40 rooms), Recovery Unit (23 rooms).
- Rooms are numbered 101-140 and 201-223, assigned to the appropriate units.
- This sets up your Firestore for immediate use with the app.
# hospital-patient-flow-tracker
