// src/Stats.jsx
import React from 'react'
import Sidebar from './Sidebar'
import { Pie, Bar } from 'react-chartjs-2'
import "./Stats.css"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from 'chart.js';
import "./Stats.css";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Stats = () => {

  // demo stats - replace with real fetch if needed
  const pieData = {
    labels: ['Tech', 'Life', 'Tutorial', 'News'],
    datasets: [{
      data: [12, 7, 5, 6],
      backgroundColor: ['#111827','#374151','#6b7280','#9ca3af'],
      hoverOffset: 6
    }]
  };

  const barData = {
    labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    datasets: [{
      label: 'Posts',
      data: [2, 4, 3, 6, 5, 7],
      backgroundColor: '#111827'
    }]
  };

  return (
    <div className="stats-page page-with-sidebar">

      <div className="stats-layout">
        <aside className="stats-sidebar"><Sidebar/></aside>
        <main className="stats-main">
          <h2 className="stats-heading">Site Statistics</h2>

          <div className="stats-cards">
            <div className="stat-card">
              <h3>Total Posts</h3>
              <p className="stat-number">120</p>
            </div>
            <div className="stat-card">
              <h3>Bookmarks</h3>
              <p className="stat-number">38</p>
            </div>
            <div className="stat-card">
              <h3>Active Users</h3>
              <p className="stat-number">42</p>
            </div>
          </div>

          <div className="charts-row">
            <div className="chart-col">
              <h4 className="chart-title">Category distribution</h4>
              <div className="chart-wrap"><Pie data={pieData} /></div>
            </div>
            <div className="chart-col">
              <h4 className="chart-title">Posts (last 6 months)</h4>
              <div className="chart-wrap"><Bar data={barData} /></div>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}

export default Stats;
