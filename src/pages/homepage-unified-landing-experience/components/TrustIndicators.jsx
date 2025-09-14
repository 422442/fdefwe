import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TrustIndicators = () => {
  const governmentPartners = [
    {
      name: 'Ministry of Tourism',
      logo: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Official tourism safety initiative'
    },
    {
      name: 'Ministry of Home Affairs',
      logo: 'https://images.pixabay.com/photo/2018/03/07/18/42/bitcoin-3206918_200.jpg',
      description: 'National security framework'
    },
    {
      name: 'Digital India',
      logo: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      description: 'Technology infrastructure support'
    }
  ];

  const certifications = [
    {
      name: 'ISO 27001',
      icon: 'Shield',
      description: 'Information Security Management',
      status: 'Certified',
      color: 'success'
    },
    {
      name: 'SOC 2 Type II',
      icon: 'Lock',
      description: 'Security & Availability Controls',
      status: 'Compliant',
      color: 'primary'
    },
    {
      name: 'GDPR',
      icon: 'UserCheck',
      description: 'Data Protection Regulation',
      status: 'Compliant',
      color: 'accent'
    },
    {
      name: 'PCI DSS',
      icon: 'CreditCard',
      description: 'Payment Card Industry Standard',
      status: 'Level 1',
      color: 'secondary'
    }
  ];

  const systemStatus = [
    {
      service: 'AI Detection System',
      status: 'operational',
      uptime: '99.97%',
      lastIncident: 'None in 45 days'
    },
    {
      service: 'Emergency Response Network',
      status: 'operational',
      uptime: '100%',
      lastIncident: 'None in 90 days'
    },
    {
      service: 'Mobile Application',
      status: 'operational',
      uptime: '99.95%',
      lastIncident: 'Minor update 2 days ago'
    },
    {
      service: 'Data Processing Pipeline',
      status: 'operational',
      uptime: '99.99%',
      lastIncident: 'None in 30 days'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'success';
      case 'degraded': return 'warning';
      case 'outage': return 'error';
      default: return 'muted';
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by <span className="gradient-primary bg-clip-text text-transparent">Government</span> & <span className="text-accent">Citizens</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our platform is built on a foundation of trust, transparency, and government partnerships, ensuring the highest standards of security and reliability.
          </p>
        </div>

        {/* Government Partnerships */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground text-center mb-8">
            Official Government Partners
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {governmentPartners?.map((partner, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border shadow-soft hover-lift">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={partner?.logo}
                      alt={partner?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{partner?.name}</h4>
                    <p className="text-sm text-text-secondary">{partner?.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-success">
                  <Icon name="CheckCircle" size={16} />
                  <span className="text-sm font-medium">Active Partnership</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground text-center mb-8">
            Security Certifications & Compliance
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border shadow-soft text-center hover-lift">
                <div className={`w-16 h-16 bg-${cert?.color}/10 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon name={cert?.icon} size={32} color={`var(--color-${cert?.color})`} />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{cert?.name}</h4>
                <p className="text-sm text-text-secondary mb-3">{cert?.description}</p>
                <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-${cert?.color}/10 text-${cert?.color}`}>
                  <Icon name="Award" size={14} />
                  <span className="text-xs font-medium">{cert?.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live System Status */}
        <div className="mb-16">
          <div className="bg-card rounded-2xl p-8 border border-border shadow-strong">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold text-foreground">Live System Status</h3>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse-soft"></div>
                <span className="text-sm font-medium text-success">All Systems Operational</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {systemStatus?.map((system, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 bg-${getStatusColor(system?.status)} rounded-full`}></div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground">{system?.service}</h4>
                      <p className="text-xs text-text-secondary">{system?.lastIncident}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-foreground">{system?.uptime}</div>
                    <div className="text-xs text-text-secondary">Uptime</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
              <Link to="/trust-security-center" className="flex-1">
                <Button variant="outline" fullWidth iconName="BarChart3" iconPosition="left">
                  Detailed Status Page
                </Button>
              </Link>
              <Button variant="ghost" fullWidth iconName="Bell" iconPosition="left">
                Subscribe to Updates
              </Button>
            </div>
          </div>
        </div>

        {/* Trust Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-card rounded-xl border border-border shadow-soft">
            <div className="text-3xl font-bold text-success mb-2">2.8M+</div>
            <div className="text-sm text-text-secondary">Tourists Protected</div>
            <div className="text-xs text-success mt-1">Since launch</div>
          </div>

          <div className="text-center p-6 bg-card rounded-xl border border-border shadow-soft">
            <div className="text-3xl font-bold text-primary mb-2">100%</div>
            <div className="text-sm text-text-secondary">Incident Resolution</div>
            <div className="text-xs text-primary mt-1">Success rate</div>
          </div>

          <div className="text-center p-6 bg-card rounded-xl border border-border shadow-soft">
            <div className="text-3xl font-bold text-accent mb-2">&lt;30s</div>
            <div className="text-sm text-text-secondary">Response Time</div>
            <div className="text-xs text-accent mt-1">Average</div>
          </div>

          <div className="text-center p-6 bg-card rounded-xl border border-border shadow-soft">
            <div className="text-3xl font-bold text-secondary mb-2">24/7</div>
            <div className="text-sm text-text-secondary">Monitoring</div>
            <div className="text-xs text-secondary mt-1">Always active</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;