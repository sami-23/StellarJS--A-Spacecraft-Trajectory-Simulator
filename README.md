# 🚀 StellarJS: A Spacecraft Trajectory Simulator

StellarJS is a dynamic web application built using the MERN Stack, designed to simulate and visualize spacecraft trajectories in a 3D space environment. With StellarJS, users can input initial conditions, adjust celestial body parameters, and observe orbital paths with real-time physics calculations and interactive 3D graphics.

## ✨ Features

- **3D Visualization**: Explore spacecraft trajectories in a fully interactive 3D space environment.
- **Real-Time Physics**: Experience accurate physics calculations for realistic trajectory simulations.
- **User Inputs**: Customize initial conditions and celestial body parameters to tailor simulations.
- **Interactive Controls**: Easily navigate and manipulate the 3D space using intuitive controls.

## 🛠 How to Run

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/)

### Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd StellarJS--A-Spacecraft-Trajectory-Simulator
   ```

2. **Install server dependencies**:
   ```bash
   npm install
   ```

3. **Install client dependencies**:
   ```bash
   cd client
   npm install
   ```

4. **Set up the environment variables**:
   - Create a `.env` file in the root directory.
   - Add your MongoDB URI:
     ```
     MONGODB_URI=<Your MongoDB URI Here>
     ```

5. **Run the application**:
   ```bash
   npm run dev
   ```

   The application will start on the default ports.

## 🧑‍💻 Tech Stack

- **Frontend**: React, @react-three/fiber, @react-three/drei
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Physics Engine**: three-physx, @react-three/rapier
- **Other Tools**: Axios, concurrently, nodemon

## 🎯 Benefits of StellarJS

- **Educational Tool**: Learn about orbital mechanics and dynamics through interactive simulations.
- **Research Aid**: A useful tool for researchers and students in space sciences and engineering.
- **Engaging Experience**: Provides an engaging way to visualize complex space phenomena.

## 🚀 Future Improvements

- **Expanded Celestial Models**: Include more celestial bodies and complex orbital scenarios.
- **Enhanced UI**: Improve user interface for better user experience and accessibility.
- **Advanced Physics**: Incorporate more advanced physics models for higher accuracy.

## 🙏 Credits

Created and maintained by **Sami Malik**.

---

Feel free to explore the cosmos with StellarJS and contribute to its development! 🌌🌟