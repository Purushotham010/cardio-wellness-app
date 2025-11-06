# **App Name**: CardioAI Wellness

## Core Features:

- Camera Feed Analysis: Utilize the device's camera to capture facial video for analysis, ensuring user consent and privacy.
- Remote Photoplethysmography (rPPG): Employ rPPG techniques to estimate heart rate, blood pressure, respiration rate, and stress index from facial video analysis. This uses the video to extract data and doesn't involve direct contact with the body.
- Real-time Vital Signs Display: Generate and display vital signs including heart rate (BPM), respiration rate (per min), estimated blood pressure (SBP/DBP), and stress index (0–1 scale).
- Personalized Adaptive Insight Generation: Provide a tool for generating a personalized adaptive insight summarizing cardiovascular condition, trends, and recommendations based on analyzed data and generative AI.
- Data Storage: Store analyzed data, vital signs, and insights in Firebase Firestore under user collections (users, vitals, insights).
- Historical Data Adaptation: Adapt and refine predictions using each user’s historical data to improve accuracy over time. Each time data is gathered, update a table and use it for future decision making.
- Recommendation output: Generate 3 short personalized recommendations that use AI to reason when to take historical health info into account.

## Style Guidelines:

- Primary color: Deep, calming blue (#3F51B5) to evoke trust and health.
- Background color: Very light blue (#E8EAF6), almost white, to ensure readability and a clean interface.
- Accent color: A contrasting warm orange (#FF9800) to draw attention to key metrics and call to actions.
- Body and headline font: 'Inter', a grotesque-style sans-serif, will be used for all text, providing a clean, modern and neutral feel.
- Use clean, minimalist icons to represent vital signs and recommendations.
- Design a dashboard-style layout with clear sections for vital signs, insights, and recommendations.
- Subtle animations to display data updates and guide the user through the app.