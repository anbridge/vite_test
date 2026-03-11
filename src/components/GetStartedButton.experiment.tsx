import React from 'react'

interface GetStartedButtonProps {
  label?: string
  large?: boolean
}

const GetStartedButton: React.FC<GetStartedButtonProps> = ({ label = 'Get Started Now →', large = false }) => {
  return (
    <button
      className={`btn btn-primary${large ? ' btn-large' : ''}`}
      style={{
        backgroundColor: '#22c55e',
        borderColor: '#16a34a',
        color: '#ffffff',
        padding: large ? undefined : '12px 28px',
        fontSize: large ? undefined : '1.05rem',
      }}
    >
      {label}
    </button>
  )
}

export default GetStartedButton
