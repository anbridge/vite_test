import React from "react";
import { Experiment } from "@probat/react";
import './Features.css';

interface Feature {
  icon: string
  title: string
  description: string
}

// Control component (original)
const FeaturesControl: React.FC = () => {
  const features: Feature[] = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Built for speed with optimized performance and minimal loading times.'
    },
    {
      icon: '🔒',
      title: 'Secure',
      description: 'Enterprise-grade security with end-to-end encryption and compliance.'
    },
    {
      icon: '📱',
      title: 'Responsive',
      description: 'Perfect experience across all devices and screen sizes.'
    },
    {
      icon: '🎨',
      title: 'Customizable',
      description: 'Fully customizable themes and components to match your brand.'
    },
    {
      icon: '🚀',
      title: 'Scalable',
      description: 'Grows with your business from startup to enterprise scale.'
    },
    {
      icon: '💬',
      title: 'Support',
      description: '24/7 customer support with dedicated success managers.'
    }
  ]

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Why Choose Us?</h2>
          <p className="section-description">
            Discover the features that make our platform the best choice for your needs.
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Variant component (V1)
const FeaturesVariant: React.FC = () => {
  const features: Feature[] = [
    {
      icon: '⚡',
      title: 'Launch Instantly',
      description: 'Experience blazing-fast performance that gets you up and running in seconds.'
    },
    {
      icon: '🔒',
      title: 'Stay Protected',
      description: 'Keep your data safe with enterprise-grade encryption that secures every transaction.'
    },
    {
      icon: '📱',
      title: 'Work Anywhere',
      description: 'Access your tools seamlessly on any device, from desktop to mobile.'
    },
    {
      icon: '🎨',
      title: 'Match Your Brand',
      description: 'Customize every element to reflect your unique identity and style.'
    },
    {
      icon: '🚀',
      title: 'Grow Without Limits',
      description: 'Scale effortlessly as your business expands from startup to enterprise.'
    },
    {
      icon: '💬',
      title: 'Get Help 24/7',
      description: 'Receive instant support whenever you need it from our dedicated team.'
    }
  ]

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What You Get</h2>
          <p className="section-description">
            Discover the features that make our platform the best choice for your needs.
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Wrapper component that keeps the original export name
const Features: React.FC = () => {
  return (
    <Experiment
      id="exp_Features_20260318_f7a3d8e1"
      control={<FeaturesControl />}
      variants={{ V1: <FeaturesVariant /> }}
    />
  )
}

export default Features;
