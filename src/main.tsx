import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.css';
import {
  Activity, TrendingUp, TrendingDown, Cpu, Database, HardDrive,
  Network, Clock, Zap, Server, BarChart3, Settings, Download,
  RefreshCw, Eye, Filter, Calendar, Users, CheckCircle, AlertTriangle
} from 'lucide-react';

// Types
interface Metric {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  status: 'good' | 'warning' | 'critical';
  category: string;
  timestamp: string;
}

interface PerformanceData {
  service: string;
  requests: number;
  avgResponseTime: number;
  errorRate: number;
  uptime: number;
}

// Mock Data
const systemMetrics: Metric[] = [
  { id: '1', name: 'CPU Usage', value: 42, unit: '%', change: -3.2, status: 'good', category: 'System', timestamp: '1 min ago' },
  { id: '2', name: 'Memory Usage', value: 68, unit: '%', change: 5.1, status: 'warning', category: 'System', timestamp: '1 min ago' },
  { id: '3', name: 'Disk I/O', value: 234, unit: 'MB/s', change: -12.3, status: 'good', category: 'System', timestamp: '1 min ago' },
  { id: '4', name: 'Network Throughput', value: 456, unit: 'Mbps', change: 8.7, status: 'good', category: 'Network', timestamp: '1 min ago' },
  { id: '5', name: 'Active Connections', value: 1247, unit: 'conn', change: 15.2, status: 'good', category: 'Network', timestamp: '1 min ago' },
  { id: '6', name: 'Database Queries/sec', value: 3421, unit: 'q/s', change: -2.1, status: 'good', category: 'Database', timestamp: '1 min ago' },
  { id: '7', name: 'Cache Hit Rate', value: 94.5, unit: '%', change: 1.2, status: 'good', category: 'Database', timestamp: '1 min ago' },
  { id: '8', name: 'API Requests/min', value: 8934, unit: 'req/min', change: 23.4, status: 'good', category: 'Application', timestamp: '1 min ago' },
];

const performanceData: PerformanceData[] = [
  { service: 'API Gateway', requests: 45234, avgResponseTime: 45, errorRate: 0.12, uptime: 99.98 },
  { service: 'Auth Service', requests: 23456, avgResponseTime: 32, errorRate: 0.08, uptime: 99.95 },
  { service: 'Candidate Service', requests: 18765, avgResponseTime: 78, errorRate: 0.23, uptime: 99.87 },
  { service: 'Requisition Service', requests: 12345, avgResponseTime: 234, errorRate: 1.45, uptime: 98.45 },
  { service: 'Email Service', requests: 8901, avgResponseTime: 156, errorRate: 0.34, uptime: 99.12 },
];

function OperationalMetrics() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [timeRange, setTimeRange] = useState('1h');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'performance', label: 'Performance', icon: Zap },
    { id: 'resources', label: 'Resources', icon: Server },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const categories = ['all', 'System', 'Network', 'Database', 'Application'];
  const timeRanges = ['5m', '15m', '1h', '6h', '24h', '7d'];

  const filteredMetrics = systemMetrics.filter(m =>
    selectedCategory === 'all' || m.category === selectedCategory
  );

  const OverviewTab = () => (
    <div>
      {/* Time Range Selector */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {timeRanges.map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg transition ${
                timeRange === range ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition flex items-center gap-2">
            <RefreshCw className="w-5 h-5" />
            Refresh
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <Cpu className="w-8 h-8 text-blue-400" />
            <TrendingDown className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">CPU Usage</p>
          <p className="text-3xl font-bold mb-1">42%</p>
          <p className="text-sm text-green-400">-3.2% from avg</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <Database className="w-8 h-8 text-purple-400" />
            <TrendingUp className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">Memory Usage</p>
          <p className="text-3xl font-bold mb-1">68%</p>
          <p className="text-sm text-yellow-400">+5.1% from avg</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <Network className="w-8 h-8 text-green-400" />
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">Network I/O</p>
          <p className="text-3xl font-bold mb-1">456 Mbps</p>
          <p className="text-sm text-green-400">+8.7% from avg</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <Zap className="w-8 h-8 text-yellow-400" />
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">API Requests</p>
          <p className="text-3xl font-bold mb-1">8.9K/min</p>
          <p className="text-sm text-green-400">+23.4% from avg</p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">All Metrics</h2>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-white"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredMetrics.map((metric) => (
            <div key={metric.id} className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">{metric.name}</span>
                <span className={`w-2 h-2 rounded-full ${
                  metric.status === 'good' ? 'bg-green-400' :
                  metric.status === 'warning' ? 'bg-yellow-400' :
                  'bg-red-400'
                }`}></span>
              </div>
              <p className="text-2xl font-bold mb-1">{metric.value}{metric.unit}</p>
              <div className="flex items-center gap-1 text-sm">
                {metric.change > 0 ? (
                  <TrendingUp className={`w-4 h-4 ${metric.status === 'warning' ? 'text-yellow-400' : 'text-green-400'}`} />
                ) : (
                  <TrendingDown className="w-4 h-4 text-green-400" />
                )}
                <span className={metric.change > 0 && metric.status === 'warning' ? 'text-yellow-400' : 'text-green-400'}>
                  {Math.abs(metric.change)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">System Performance Trends</h3>
        <div className="h-64 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <BarChart3 className="w-16 h-16 mx-auto mb-2 text-gray-600" />
            <p>Performance charts over {timeRange} would be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );

  const PerformanceTab = () => (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Service Performance</h2>
        <p className="text-gray-400">Real-time performance metrics for all services</p>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-750 border-b border-gray-700">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Service</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Requests</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Avg Response Time</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Error Rate</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Uptime</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {performanceData.map((perf, idx) => (
              <tr key={idx} className="border-b border-gray-700 hover:bg-gray-750/50">
                <td className="px-6 py-4 font-medium">{perf.service}</td>
                <td className="px-6 py-4 text-gray-300">{perf.requests.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`font-medium ${
                    perf.avgResponseTime < 100 ? 'text-green-400' :
                    perf.avgResponseTime < 200 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {perf.avgResponseTime}ms
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`font-medium ${
                    perf.errorRate < 0.5 ? 'text-green-400' :
                    perf.errorRate < 1 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {perf.errorRate}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`font-medium ${
                    perf.uptime >= 99.5 ? 'text-green-400' :
                    perf.uptime >= 98 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {perf.uptime}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-gray-700 rounded transition">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-gray-700 rounded transition">
                      <BarChart3 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Performance Insights */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <CheckCircle className="w-10 h-10 text-green-400 mb-3" />
          <h3 className="text-lg font-bold mb-2">Healthy Services</h3>
          <p className="text-3xl font-bold mb-1">4</p>
          <p className="text-sm text-gray-400">Operating within normal parameters</p>
        </div>
        <div className="bg-gray-800 border border-yellow-700/50 rounded-lg p-6">
          <AlertTriangle className="w-10 h-10 text-yellow-400 mb-3" />
          <h3 className="text-lg font-bold mb-2">Degraded Performance</h3>
          <p className="text-3xl font-bold mb-1">1</p>
          <p className="text-sm text-gray-400">Requisition Service - High latency</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <TrendingUp className="w-10 h-10 text-blue-400 mb-3" />
          <h3 className="text-lg font-bold mb-2">Total Throughput</h3>
          <p className="text-3xl font-bold mb-1">108K</p>
          <p className="text-sm text-gray-400">Requests in the last hour</p>
        </div>
      </div>
    </div>
  );

  const ResourcesTab = () => (
    <div>
      <h2 className="text-2xl font-bold mb-6">Resource Utilization</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CPU */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Cpu className="w-8 h-8 text-blue-400" />
              <div>
                <h3 className="text-lg font-bold">CPU Usage</h3>
                <p className="text-sm text-gray-400">Current utilization</p>
              </div>
            </div>
            <p className="text-3xl font-bold">42%</p>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden mb-3">
            <div className="h-full bg-blue-500" style={{ width: '42%' }}></div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-400">User</p>
              <p className="font-medium">28%</p>
            </div>
            <div>
              <p className="text-gray-400">System</p>
              <p className="font-medium">12%</p>
            </div>
            <div>
              <p className="text-gray-400">Idle</p>
              <p className="font-medium">58%</p>
            </div>
          </div>
        </div>

        {/* Memory */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-purple-400" />
              <div>
                <h3 className="text-lg font-bold">Memory Usage</h3>
                <p className="text-sm text-gray-400">RAM utilization</p>
              </div>
            </div>
            <p className="text-3xl font-bold">68%</p>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden mb-3">
            <div className="h-full bg-purple-500" style={{ width: '68%' }}></div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Used</p>
              <p className="font-medium">10.9 GB</p>
            </div>
            <div>
              <p className="text-gray-400">Free</p>
              <p className="font-medium">5.1 GB</p>
            </div>
            <div>
              <p className="text-gray-400">Total</p>
              <p className="font-medium">16 GB</p>
            </div>
          </div>
        </div>

        {/* Disk */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <HardDrive className="w-8 h-8 text-green-400" />
              <div>
                <h3 className="text-lg font-bold">Disk Usage</h3>
                <p className="text-sm text-gray-400">Storage utilization</p>
              </div>
            </div>
            <p className="text-3xl font-bold">54%</p>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden mb-3">
            <div className="h-full bg-green-500" style={{ width: '54%' }}></div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Used</p>
              <p className="font-medium">270 GB</p>
            </div>
            <div>
              <p className="text-gray-400">Free</p>
              <p className="font-medium">230 GB</p>
            </div>
            <div>
              <p className="text-gray-400">Total</p>
              <p className="font-medium">500 GB</p>
            </div>
          </div>
        </div>

        {/* Network */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Network className="w-8 h-8 text-yellow-400" />
              <div>
                <h3 className="text-lg font-bold">Network I/O</h3>
                <p className="text-sm text-gray-400">Data transfer rate</p>
              </div>
            </div>
            <p className="text-3xl font-bold">456 Mbps</p>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden mb-3">
            <div className="h-full bg-yellow-500" style={{ width: '46%' }}></div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Inbound</p>
              <p className="font-medium">234 Mbps</p>
            </div>
            <div>
              <p className="text-gray-400">Outbound</p>
              <p className="font-medium">222 Mbps</p>
            </div>
            <div>
              <p className="text-gray-400">Capacity</p>
              <p className="font-medium">1 Gbps</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Operational Metrics</h1>
          <p className="text-gray-400">Real-time system and application performance monitoring</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-4 border-b-2 transition ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-400'
                      : 'border-transparent text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'performance' && <PerformanceTab />}
        {activeTab === 'resources' && <ResourcesTab />}
        {activeTab === 'settings' && (
          <div className="text-center py-12">
            <Settings className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">Metrics collection and retention settings</p>
          </div>
        )}
      </div>

      {/* Status */}
      <div className="max-w-7xl mx-auto px-8 pb-8">
        <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
          <p className="text-green-400 text-sm">
            <strong>Status:</strong> Operational Metrics collecting {systemMetrics.length} metrics on port 3045
          </p>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <OperationalMetrics />
  </React.StrictMode>
);

