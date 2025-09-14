import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerSections = [
    {
      title: 'Platform',
      links: [
        { name: 'Safety Showcase', path: '/interactive-safety-showcase' },
        { name: 'Command Dashboard', path: '/responder-command-dashboard' },
        { name: 'Trust Center', path: '/trust-security-center' },
        { name: 'Onboarding Hub', path: '/multilingual-onboarding-hub' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Safety Guidelines', path: '/multilingual-onboarding-hub' },
        { name: 'Emergency Contacts', path: '/trust-security-center' },
        { name: 'Coverage Areas', path: '/interactive-safety-showcase' },
        { name: 'System Status', path: '/trust-security-center' }
      ]
    },
    {
      title: 'Partners',
      links: [
        { name: 'Integration Portal', path: '/integration-partnership-portal' },
        { name: 'Government Relations', path: '/trust-security-center' },
        { name: 'Tourism Industry', path: '/integration-partnership-portal' },
        { name: 'Technology Partners', path: '/integration-partnership-portal' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', path: '/multilingual-onboarding-hub' },
        { name: 'Contact Us', path: '/trust-security-center' },
        { name: 'Privacy Policy', path: '/trust-security-center' },
        { name: 'Terms of Service', path: '/trust-security-center' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: 'Twitter', url: '#' },
    { name: 'Facebook', icon: 'Facebook', url: '#' },
    { name: 'LinkedIn', icon: 'Linkedin', url: '#' },
    { name: 'Instagram', icon: 'Instagram', url: '#' },
    { name: 'YouTube', icon: 'Youtube', url: '#' }
  ];

  const emergencyNumbers = [
    { service: 'Police', number: '100', icon: 'Shield' },
    { service: 'Medical', number: '108', icon: 'Heart' },
    { service: 'Fire', number: '101', icon: 'Flame' },
    { service: 'Tourist Helpline', number: '1363', icon: 'Phone' }
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Emergency Numbers Bar */}
      <div className="bg-error py-4">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-error-foreground">
            <span className="font-semibold text-sm">Emergency Numbers:</span>
            {emergencyNumbers?.map((emergency, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name={emergency?.icon} size={16} />
                <span className="text-sm">
                  {emergency?.service}: <strong>{emergency?.number}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link to="/homepage-unified-landing-experience" className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center">
                    <Icon name="Shield" size={28} color="white" strokeWidth={2.5} />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full animate-pulse-soft"></div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-background">SafeGuard India</h3>
                  <p className="text-sm text-background/70 -mt-1">Invisible Protection, Visible Innovation</p>
                </div>
              </Link>
              
              <p className="text-background/80 mb-6 leading-relaxed">
                India's first AI-powered crisis response platform that bridges the gap between tourist safety and emergency response infrastructure. Protecting millions of travelers through cutting-edge technology and seamless coordination.
              </p>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <span className="text-sm text-background/70">Follow us:</span>
                {socialLinks?.map((social, index) => (
                  <a
                    key={index}
                    href={social?.url}
                    className="w-10 h-10 bg-background/10 hover:bg-background/20 rounded-lg flex items-center justify-center transition-smooth hover-lift"
                    aria-label={social?.name}
                  >
                    <Icon name={social?.icon} size={20} color="var(--color-background)" />
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            {footerSections?.map((section, index) => (
              <div key={index}>
                <h4 className="text-lg font-semibold text-background mb-6">{section?.title}</h4>
                <ul className="space-y-3">
                  {section?.links?.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link?.path}
                        className="text-background/70 hover:text-background transition-smooth text-sm"
                      >
                        {link?.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* System Status Bar */}
      <div className="border-t border-background/20 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-background/70">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft"></div>
                <span>All Systems Operational</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={14} />
                <span>2,847 Protected Today</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={14} />
                <span>99.97% Uptime</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-sm text-background/70">
              <span>Last updated: Dec 12, 2025 15:28 IST</span>
              <Link to="/trust-security-center" className="text-secondary hover:text-secondary/80 transition-smooth">
                View Status Page
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-background/20 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-background/70">
              <span>© {currentYear} SafeGuard India. All rights reserved.</span>
              <span>Made with ❤️ in India</span>
            </div>

            <div className="flex items-center space-x-6 text-sm">
              <Link to="/trust-security-center" className="text-background/70 hover:text-background transition-smooth">
                Privacy Policy
              </Link>
              <Link to="/trust-security-center" className="text-background/70 hover:text-background transition-smooth">
                Terms of Service
              </Link>
              <Link to="/trust-security-center" className="text-background/70 hover:text-background transition-smooth">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;