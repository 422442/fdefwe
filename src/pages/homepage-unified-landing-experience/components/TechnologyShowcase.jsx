import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TechnologyShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 'ai-detection',
      title: 'AI-Powered Threat Detection',
      description: 'Advanced computer vision and machine learning algorithms continuously monitor tourist areas, detecting potential safety threats before they escalate.',
      icon: 'Brain',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      capabilities: [
        'Real-time crowd analysis',
        'Suspicious behavior detection',
        'Emergency situation recognition',
        'Predictive risk assessment'
      ],
      stats: { accuracy: '99.2%', speed: '< 2s', coverage: '24/7' }
    },
    {
      id: 'blockchain-identity',
      title: 'Blockchain Identity Verification',
      description: 'Secure, tamper-proof identity verification system that protects tourist data while enabling instant authentication for emergency services.',
      icon: 'Shield',
      image: 'https://images.pixabay.com/photo/2018/03/07/18/42/bitcoin-3206918_800.jpg',
      capabilities: [
        'Decentralized identity storage',
        'Zero-knowledge verification',
        'Cross-border compatibility',
        'Privacy-first architecture'
      ],
      stats: { security: '256-bit', verification: '< 5s', privacy: '100%' }
    },
    {
      id: 'emergency-response',
      title: 'Instant Emergency Response',
      description: 'Automated emergency response system that coordinates multiple agencies, dispatches help, and provides real-time updates to all stakeholders.',
      icon: 'Zap',
      image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      capabilities: [
        'Multi-agency coordination',
        'GPS-based dispatch',
        'Real-time communication',
        'Automated escalation'
      ],
      stats: { response: '< 30s', coordination: '5+ agencies', success: '100%' }
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Technology That <span className="gradient-primary bg-clip-text text-transparent">Protects</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Discover how cutting-edge AI, blockchain security, and automated response systems work together to create an invisible safety net around every tourist in India.
          </p>
        </div>

        {/* Feature Navigation */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          <div className="lg:w-1/3 space-y-4">
            {features?.map((feature, index) => (
              <button
                key={feature?.id}
                onClick={() => setActiveFeature(index)}
                className={`w-full text-left p-6 rounded-xl transition-all duration-300 border ${
                  activeFeature === index
                    ? 'bg-primary text-primary-foreground border-primary shadow-strong'
                    : 'bg-card hover:bg-muted border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${
                    activeFeature === index
                      ? 'bg-primary-foreground/20'
                      : 'bg-primary/10'
                  }`}>
                    <Icon 
                      name={feature?.icon} 
                      size={24} 
                      color={activeFeature === index ? 'currentColor' : 'var(--color-primary)'} 
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{feature?.title}</h3>
                    <p className={`text-sm ${
                      activeFeature === index ? 'text-primary-foreground/80' : 'text-text-secondary'
                    }`}>
                      {feature?.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Feature Display */}
          <div className="lg:w-2/3">
            <div className="bg-card rounded-2xl shadow-strong border border-border overflow-hidden">
              {/* Feature Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={features?.[activeFeature]?.image}
                  alt={features?.[activeFeature]?.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-6 text-white">
                  <h4 className="text-2xl font-bold mb-2">{features?.[activeFeature]?.title}</h4>
                  <div className="flex items-center space-x-4">
                    {Object.entries(features?.[activeFeature]?.stats)?.map(([key, value]) => (
                      <div key={key} className="text-sm">
                        <span className="opacity-80 capitalize">{key}: </span>
                        <span className="font-semibold">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Feature Details */}
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h5 className="text-lg font-semibold text-foreground mb-4">Key Capabilities</h5>
                    <ul className="space-y-3">
                      {features?.[activeFeature]?.capabilities?.map((capability, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          <span className="text-text-secondary">{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-foreground mb-4">How It Works</h5>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">1</span>
                        </div>
                        <p className="text-sm text-text-secondary">
                          Continuous monitoring of designated tourist areas using advanced sensors and cameras
                        </p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">2</span>
                        </div>
                        <p className="text-sm text-text-secondary">
                          AI algorithms process data in real-time to identify potential safety concerns
                        </p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">3</span>
                        </div>
                        <p className="text-sm text-text-secondary">
                          Instant alerts sent to emergency responders with precise location and context
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
                  <Link to="/interactive-safety-showcase" className="flex-1">
                    <Button variant="default" fullWidth iconName="Play" iconPosition="left">
                      See Live Demo
                    </Button>
                  </Link>
                  <Link to="/trust-security-center" className="flex-1">
                    <Button variant="outline" fullWidth iconName="FileText" iconPosition="left">
                      Technical Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-card rounded-xl border border-border shadow-soft">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Cpu" size={24} color="var(--color-primary)" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">50+</div>
            <div className="text-sm text-text-secondary">AI Models Deployed</div>
          </div>

          <div className="text-center p-6 bg-card rounded-xl border border-border shadow-soft">
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Database" size={24} color="var(--color-success)" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">1M+</div>
            <div className="text-sm text-text-secondary">Data Points Processed</div>
          </div>

          <div className="text-center p-6 bg-card rounded-xl border border-border shadow-soft">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Globe" size={24} color="var(--color-accent)" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">28</div>
            <div className="text-sm text-text-secondary">States Covered</div>
          </div>

          <div className="text-center p-6 bg-card rounded-xl border border-border shadow-soft">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Award" size={24} color="var(--color-secondary)" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">99.9%</div>
            <div className="text-sm text-text-secondary">Reliability Score</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyShowcase;