import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const InteractiveMap = () => {
  const [activeRegion, setActiveRegion] = useState(null);
  const [liveStats, setLiveStats] = useState({
    activeTourists: 2847,
    avgResponseTime: 28,
    incidentsResolved: 1456,
    systemUptime: 99.97
  });

  const regions = [
    {
      id: 'north',
      name: 'Northern India',
      states: ['Delhi', 'Punjab', 'Haryana', 'Himachal Pradesh', 'Uttarakhand', 'Jammu & Kashmir'],
      coverage: 95,
      activeTourists: 1247,
      responseTime: 25,
      position: { top: '20%', left: '45%' }
    },
    {
      id: 'west',
      name: 'Western India',
      states: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Goa'],
      coverage: 98,
      activeTourists: 892,
      responseTime: 22,
      position: { top: '40%', left: '25%' }
    },
    {
      id: 'south',
      name: 'Southern India',
      states: ['Karnataka', 'Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Telangana'],
      coverage: 97,
      activeTourists: 634,
      responseTime: 30,
      position: { top: '65%', left: '40%' }
    },
    {
      id: 'east',
      name: 'Eastern India',
      states: ['West Bengal', 'Odisha', 'Jharkhand', 'Bihar'],
      coverage: 92,
      activeTourists: 74,
      responseTime: 35,
      position: { top: '45%', left: '65%' }
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        activeTourists: prev?.activeTourists + Math.floor(Math.random() * 10) - 5,
        avgResponseTime: Math.max(20, Math.min(35, prev?.avgResponseTime + Math.floor(Math.random() * 6) - 3)),
        incidentsResolved: prev?.incidentsResolved + Math.floor(Math.random() * 3),
        systemUptime: Math.max(99.5, Math.min(100, prev?.systemUptime + (Math.random() * 0.1) - 0.05))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Real-Time Coverage Across India
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our AI-powered safety network spans across major tourist destinations, providing comprehensive protection with real-time monitoring and instant response capabilities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive Map */}
          <div className="relative">
            <div className="bg-card rounded-2xl p-8 shadow-strong border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
                Coverage Map
              </h3>
              
              {/* India Map Outline */}
              <div className="relative w-full h-96 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl border-2 border-dashed border-border overflow-hidden">
                {/* Map regions */}
                {regions?.map((region) => (
                  <div
                    key={region?.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={{ top: region?.position?.top, left: region?.position?.left }}
                    onMouseEnter={() => setActiveRegion(region)}
                    onMouseLeave={() => setActiveRegion(null)}
                  >
                    {/* Region Indicator */}
                    <div className={`w-8 h-8 rounded-full border-4 transition-all duration-300 ${
                      activeRegion?.id === region?.id
                        ? 'bg-primary border-primary-foreground scale-125 shadow-lg'
                        : 'bg-success border-success-foreground hover:scale-110'
                    }`}>
                      <div className="absolute inset-0 rounded-full animate-ping bg-current opacity-30"></div>
                    </div>
                    
                    {/* Coverage Ring */}
                    <div className={`absolute inset-0 rounded-full border-2 transition-all duration-500 ${
                      activeRegion?.id === region?.id
                        ? 'border-primary scale-150 opacity-100' :'border-success scale-125 opacity-60'
                    }`} style={{ 
                      width: `${region?.coverage}px`, 
                      height: `${region?.coverage}px`,
                      marginLeft: `-${region?.coverage/2 - 16}px`,
                      marginTop: `-${region?.coverage/2 - 16}px`
                    }}></div>

                    {/* Region Label */}
                    <div className={`absolute top-full mt-2 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                      activeRegion?.id === region?.id ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    }`}>
                      <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-medium whitespace-nowrap">
                        <p className="text-sm font-medium text-foreground">{region?.name}</p>
                        <p className="text-xs text-text-secondary">{region?.coverage}% Coverage</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 border border-border">
                  <div className="flex items-center space-x-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-success rounded-full"></div>
                      <span className="text-text-secondary">Active Coverage</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <span className="text-text-secondary">Selected Region</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Statistics */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-8 shadow-strong border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                <Icon name="Activity" size={24} className="mr-3 text-success" />
                Live System Status
              </h3>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {liveStats?.activeTourists?.toLocaleString()}
                  </div>
                  <div className="text-sm text-text-secondary">Active Tourists Protected</div>
                  <div className="flex items-center justify-center mt-2">
                    <Icon name="TrendingUp" size={16} className="text-success mr-1" />
                    <span className="text-xs text-success">+12% today</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">
                    &lt;{liveStats?.avgResponseTime}s
                  </div>
                  <div className="text-sm text-text-secondary">Avg Response Time</div>
                  <div className="flex items-center justify-center mt-2">
                    <Icon name="Clock" size={16} className="text-success mr-1" />
                    <span className="text-xs text-success">Improving</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-success mb-2">
                    {liveStats?.incidentsResolved?.toLocaleString()}
                  </div>
                  <div className="text-sm text-text-secondary">Incidents Resolved</div>
                  <div className="flex items-center justify-center mt-2">
                    <Icon name="CheckCircle" size={16} className="text-success mr-1" />
                    <span className="text-xs text-success">100% Success</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-trust mb-2">
                    {liveStats?.systemUptime?.toFixed(2)}%
                  </div>
                  <div className="text-sm text-text-secondary">System Uptime</div>
                  <div className="flex items-center justify-center mt-2">
                    <Icon name="Zap" size={16} className="text-success mr-1" />
                    <span className="text-xs text-success">Excellent</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Regional Details */}
            {activeRegion && (
              <div className="bg-card rounded-2xl p-8 shadow-strong border border-border animate-in slide-in-from-right duration-300">
                <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                  <Icon name="MapPin" size={20} className="mr-2 text-primary" />
                  {activeRegion?.name}
                </h4>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Coverage</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-success transition-all duration-500"
                          style={{ width: `${activeRegion?.coverage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-foreground">{activeRegion?.coverage}%</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Active Tourists</span>
                    <span className="text-sm font-medium text-foreground">{activeRegion?.activeTourists}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Response Time</span>
                    <span className="text-sm font-medium text-foreground">&lt;{activeRegion?.responseTime}s</span>
                  </div>

                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-text-secondary mb-2">Covered States:</p>
                    <div className="flex flex-wrap gap-1">
                      {activeRegion?.states?.map((state) => (
                        <span key={state} className="text-xs bg-muted px-2 py-1 rounded-full text-text-primary">
                          {state}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;