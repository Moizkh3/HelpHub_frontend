import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';

// Placeholder Pages (To be built next)
const Explore = () => <div>Explore Feed</div>;
const Leaderboard = () => <div>Leaderboard Page</div>;
const Notifications = () => <div>Notifications Page</div>;
const CreateRequest = () => <div>Create Request Page</div>;

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/explore" element={<MainLayout><Explore /></MainLayout>} />
        <Route path="/leaderboard" element={<MainLayout><Leaderboard /></MainLayout>} />
        <Route path="/notifications" element={<MainLayout><Notifications /></MainLayout>} />
        <Route path="/create-request" element={<MainLayout><CreateRequest /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;