import { useState, useEffect } from "react";
import { Bar, Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  PointElement, 
  LineElement, 
  ArcElement 
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function GREAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/gre-analytics');
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Server error: ${response.status} - ${errorText}`);
        }
        
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
          const text = await response.text();
          throw new Error(`Received non-JSON response: ${text.substring(0, 100)}...`);
        }
        
        const data = await response.json();
        setAnalytics(data);
      } catch (err) {
        console.error("Error fetching analytics:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-lg font-medium text-gray-700">Loading GRE analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50">
        <div className="text-center p-6 bg-white rounded-xl shadow-lg max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Chart options with modern styling
  const commonOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            family: 'Inter, sans-serif',
            size: 13,
            weight: '500'
          },
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleFont: {
          family: 'Inter, sans-serif',
          size: 14,
          weight: '600'
        },
        bodyFont: {
          family: 'Inter, sans-serif',
          size: 13
        },
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
        usePointStyle: true,
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.raw.toFixed(2)}`;
          }
        }
      },
      title: {
        display: false
      }
    },
    maintainAspectRatio: false,
    elements: {
      line: {
        tension: 0.3,
        borderWidth: 2
      },
      point: {
        radius: 4,
        hoverRadius: 6,
        borderWidth: 2
      },
      bar: {
        borderRadius: 6,
        borderSkipped: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            family: 'Inter, sans-serif'
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        ticks: {
          font: {
            family: 'Inter, sans-serif'
          }
        }
      }
    }
  };

  // Color palette
  const colors = {
    blue: {
      bg: 'rgba(99, 102, 241, 0.1)',
      border: 'rgba(99, 102, 241, 1)',
      hover: 'rgba(99, 102, 241, 0.3)'
    },
    red: {
      bg: 'rgba(239, 68, 68, 0.1)',
      border: 'rgba(239, 68, 68, 1)',
      hover: 'rgba(239, 68, 68, 0.3)'
    },
    green: {
      bg: 'rgba(16, 185, 129, 0.1)',
      border: 'rgba(16, 185, 129, 1)',
      hover: 'rgba(16, 185, 129, 0.3)'
    },
    purple: {
      bg: 'rgba(139, 92, 246, 0.1)',
      border: 'rgba(139, 92, 246, 1)',
      hover: 'rgba(139, 92, 246, 0.3)'
    },
    yellow: {
      bg: 'rgba(234, 179, 8, 0.1)',
      border: 'rgba(234, 179, 8, 1)',
      hover: 'rgba(234, 179, 8, 0.3)'
    }
  };

  // Format data with modern colors
  const formatChartData = (data) => {
    if (!data) return null;
    
    return {
      ...data,
      datasets: data.datasets.map((dataset, index) => ({
        ...dataset,
        backgroundColor: Object.values(colors)[index % 5].bg,
        borderColor: Object.values(colors)[index % 5].border,
        borderWidth: 2,
        hoverBackgroundColor: Object.values(colors)[index % 5].hover
      }))
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 p-4 md:p-6">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
          GRE Performance Dashboard
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Comprehensive analysis of GRE scores and university admission trends
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto space-y-6">
        {/* Stats Cards */}
        {analytics?.avgGreByUniversity && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {analytics.avgGreByUniversity.datasets.map((dataset, index) => {
              const avg = dataset.data.reduce((a, b) => a + b, 0) / dataset.data.length;
              const color = Object.values(colors)[index % 5];
              
              return (
                <div 
                  key={index} 
                  className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center mr-4"
                      style={{ backgroundColor: color.bg }}
                    >
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: color.border }}
                      ></div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">{dataset.label}</p>
                      <p className="text-2xl font-bold" style={{ color: color.border }}>
                        {avg.toFixed(1)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1 */}
          <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">University Score Comparison</h3>
              <div className="flex space-x-1">
                {analytics?.avgGreByUniversity?.datasets.slice(0, 3).map((dataset, index) => (
                  <div 
                    key={index}
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: Object.values(colors)[index % 5].border }}
                  ></div>
                ))}
              </div>
            </div>
            <div className="h-72 md:h-80">
              {analytics?.avgGreByUniversity && (
                <Bar 
                  data={formatChartData(analytics.avgGreByUniversity)} 
                  options={{
                    ...commonOptions,
                    scales: {
                      ...commonOptions.scales,
                      y: {
                        ...commonOptions.scales.y,
                        beginAtZero: false,
                        min: 130,
                        max: 170
                      }
                    }
                  }} 
                />
              )}
            </div>
          </div>

          {/* Chart 2 */}
          <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Verbal-Quantitative Correlation</h3>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: colors.purple.border }}></div>
                <span className="text-xs text-gray-500">Quantitative</span>
              </div>
            </div>
            <div className="h-72 md:h-80">
              {analytics?.verbalVsQuantitative && (
                <Line 
                  data={formatChartData(analytics.verbalVsQuantitative)} 
                  options={{
                    ...commonOptions,
                    scales: {
                      ...commonOptions.scales,
                      y: {
                        ...commonOptions.scales.y,
                        beginAtZero: false,
                        min: 130,
                        max: 170
                      }
                    }
                  }} 
                />
              )}
            </div>
          </div>

          {/* Chart 3 */}
          <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Score Distribution</h3>
              <div className="flex space-x-1">
                {analytics?.scoreDistribution?.labels.map((_, index) => (
                  <div 
                    key={index}
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: Object.values(colors)[index % 5].border }}
                  ></div>
                ))}
              </div>
            </div>
            <div className="h-72 md:h-80">
              {analytics?.scoreDistribution && (
                <Pie 
                  data={formatChartData(analytics.scoreDistribution)} 
                  options={commonOptions} 
                />
              )}
            </div>
          </div>

          {/* Chart 4 */}
          <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Test Center Performance</h3>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: colors.blue.border }}></div>
                <span className="text-xs text-gray-500">Average Total Score</span>
              </div>
            </div>
            <div className="h-72 md:h-96">
              {analytics?.testCenterPerformance && (
                <Line 
                  data={formatChartData(analytics.testCenterPerformance)} 
                  options={{
                    ...commonOptions,
                    scales: {
                      ...commonOptions.scales,
                      y: {
                        ...commonOptions.scales.y,
                        beginAtZero: false,
                        min: 260,
                        max: 340
                      }
                    }
                  }} 
                />
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-12 text-center text-sm text-gray-500">
        <p>GRE Analytics Dashboard • Updated {new Date().toLocaleDateString()}</p>
      </footer>
    </div>
  );
}