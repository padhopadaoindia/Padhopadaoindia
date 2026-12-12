# Student login ka setup (Firebase, free plan)

Code site me pehle se hai. Bas ye 6 kaam karne hain. Jab tak Step 5 nahi hota, login feature band rehta hai.

1. https://console.firebase.google.com par apne Gmail se login karo. "Add project" dabao, naam: padhopadaoindia, Google Analytics off rakho.
2. Left menu me Build > Authentication > Get started. Sign-in method me **Email/Password** aur **Google** dono Enable karo (Google me support email chuno).
3. Authentication > Settings > Authorized domains me `www.padhopadaoindia.com` aur `padhopadaoindia.com` add karo.
4. Build > Firestore Database > Create database > Production mode > location asia-south1 (Mumbai). Phir Rules tab me `firestore.rules` file ka poora text paste karke Publish karo.
5. Project settings (gear icon) > Your apps > Web (`</>`) > app naam do > Register. Jo `firebaseConfig` dikhe, uske apiKey, authDomain, projectId, appId ko `ppi-config.js` me paste karo. (Ye keys public hoti hain, chhupane ki zarurat nahi. Suraksha Firestore rules se hoti hai.)
6. Owner email: `ppi-config.js` me `owner` aur `firestore.rules` me 'padhopadaoindia@gmail.com' wahi Google account hona chahiye jisse aap owner page par login karoge.

Owner page: https://www.padhopadaoindia.com/owner.html (Google se login, sirf owner account chalega).
