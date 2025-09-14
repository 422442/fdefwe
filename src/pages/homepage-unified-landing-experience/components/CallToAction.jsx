import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CallToAction = () => {
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e?.preventDefault();
    if (email && phoneNumber) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
        setPhoneNumber('');
      }, 3000);
    }
  };

  const appStoreLinks = [
    {
      platform: 'iOS',
      icon: 'Smartphone',
      url: '#',
      label: 'Download on App Store'
    },
    {
      platform: 'Android',
      icon: 'Smartphone',
      url: '#',
      label: 'Get it on Google Play'
    }
  ];

  const quickActions = [
    {
      title: 'Emergency Contacts',
      description: 'Access local emergency numbers and embassy contacts',
      icon: 'Phone',
      link: '/trust-security-center',
      color: 'error'
    },
    {
      title: 'Safety Guidelines',
      description: 'Learn about safety protocols and best practices',
      icon: 'BookOpen',
      link: '/multilingual-onboarding-hub',
      color: 'primary'
    },
    {
      title: 'Coverage Areas',
      description: 'Check which areas are covered by our safety network',
      icon: 'Map',
      link: '/interactive-safety-showcase',
      color: 'success'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary to-trust relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 cultural-pattern opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Your Safety Journey <span className="text-secondary">Starts Now</span>
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Join millions of travelers who trust SafeGuard India to protect their adventures. Download the app, stay connected, and explore India with complete peace of mind.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* App Download Section */}
          <div className="bg-card/10 backdrop-blur-md rounded-2xl p-8 border border-primary-foreground/20">
            <h3 className="text-2xl font-semibold text-primary-foreground mb-6 flex items-center">
              <Icon name="Download" size={28} className="mr-3" />
              Get the SafeGuard App
            </h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {appStoreLinks?.map((store, index) => (
                  <a
                    key={index}
                    href={store?.url}
                    className="flex items-center justify-center space-x-3 bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/30 rounded-lg p-4 transition-smooth hover-lift"
                  >
                    <Icon name={store?.icon} size={24} color="white" />
                    <div className="text-left">
                      <div className="text-xs text-primary-foreground/80">Available on</div>
                      <div className="text-sm font-semibold text-primary-foreground">{store?.platform}</div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="pt-6 border-t border-primary-foreground/20">
                <h4 className="text-lg font-medium text-primary-foreground mb-4">
                  Stay Updated with Safety Alerts
                </h4>
                
                {!isSubscribed ? (
                  <form onSubmit={handleSubscribe} className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e?.target?.value)}
                      className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground placeholder-primary-foreground/60"
                      required
                    />
                    <Input
                      type="tel"
                      placeholder="Enter your phone number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e?.target?.value)}
                      className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground placeholder-primary-foreground/60"
                      required
                    />
                    <Button 
                      type="submit"
                      variant="secondary" 
                      fullWidth 
                      iconName="Bell" 
                      iconPosition="left"
                      className="font-semibold"
                    >
                      Subscribe to Safety Alerts
                    </Button>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon name="CheckCircle" size={32} color="var(--color-success)" />
                    </div>
                    <h4 className="text-lg font-semibold text-primary-foreground mb-2">
                      Successfully Subscribed!
                    </h4>
                    <p className="text-primary-foreground/80">
                      You'll receive important safety updates and alerts.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-primary-foreground mb-6">
              Quick Access
            </h3>
            
            {quickActions?.map((action, index) => (
              <Link
                key={index}
                to={action?.link}
                className="block bg-card/10 backdrop-blur-md rounded-xl p-6 border border-primary-foreground/20 hover:bg-card/20 transition-smooth hover-lift"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 bg-${action?.color}/20 rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon name={action?.icon} size={24} color={`var(--color-${action?.color})`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-primary-foreground mb-2">
                      {action?.title}
                    </h4>
                    <p className="text-primary-foreground/80 text-sm">
                      {action?.description}
                    </p>
                  </div>
                  <Icon name="ArrowRight" size={20} color="white" className="opacity-60" />
                </div>
              </Link>
            ))}

            {/* Emergency Button */}
            <div className="mt-8 p-6 bg-error/20 backdrop-blur-md rounded-xl border border-error/30">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-error/30 rounded-full flex items-center justify-center animate-pulse-soft">
                  <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-primary-foreground">
                    Emergency Situation?
                  </h4>
                  <p className="text-primary-foreground/80 text-sm">
                    Get immediate help from local authorities
                  </p>
                </div>
              </div>
              <Button 
                variant="destructive" 
                fullWidth 
                size="lg"
                iconName="Phone" 
                iconPosition="left"
                className="font-bold"
              >
                Call Emergency Services
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 pt-12 border-t border-primary-foreground/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">5M+</div>
              <div className="text-primary-foreground/80 text-sm">App Downloads</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">4.9★</div>
              <div className="text-primary-foreground/80 text-sm">User Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">28</div>
              <div className="text-primary-foreground/80 text-sm">States Covered</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">24/7</div>
              <div className="text-primary-foreground/80 text-sm">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;