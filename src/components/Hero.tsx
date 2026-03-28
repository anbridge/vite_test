import React from 'react'
import './Hero.css'
import GetStartedButton from './GetStartedButton'
import { Experiment, useProbatMetrics } from '@probat/react'

// Control component (original)
const HeroControl: React.FC = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Build Something
              <span className="gradient-text"> Amazing</span>
            </h1>
            <p className="hero-description">
              Create stunning websites and applications with our modern tools and 
              cutting-edge technology. Join thousands of developers who trust our platform.
            </p>
            <div className="hero-actions">
              <GetStartedButton large />
              <button className="btn btn-outline btn-large">
                Watch Demo
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="card-header">
                <div className="card-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="card-content">
                <div className="code-line"></div>
                <div className="code-line"></div>
                <div className="code-line"></div>
                <div className="code-line short"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Variant component (V1)
const HeroVariant: React.FC = () => {
  const { capture } = useProbatMetrics()

  const handleMouseEnter = () => {
    capture('hero_description_hover', { action: 'enter' })
  }

  const handleMouseLeave = () => {
    capture('hero_description_hover', { action: 'leave' })
  }

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Build Something
              <span className="gradient-text"> Amazing</span>
            </h1>
            <p 
              className="hero-description hero-description-rainbow"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <span style={{ fontWeight: 700 }}>
                Create stunning websites and applications with our modern tools and 
                cutting-edge technology.
              </span>{' '}
              <span style={{ fontWeight: 500, fontStyle: 'italic' }}>
                Join thousands of developers who trust our platform.
              </span>
            </p>
            <div className="hero-actions">
              <GetStartedButton large />
              <button className="btn btn-outline btn-large">
                Watch Demo
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="card-header">
                <div className="card-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="card-content">
                <div className="code-line"></div>
                <div className="code-line"></div>
                <div className="code-line"></div>
                <div className="code-line short"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Wrapper component
const Hero: React.FC = () => {
  return (
    <Experiment
      id="exp_Hero_20260328_7f8a9c1d"
      control={<HeroControl />}
      variants={{ V1: <HeroVariant /> }}
    />
  )
}

export default Hero
