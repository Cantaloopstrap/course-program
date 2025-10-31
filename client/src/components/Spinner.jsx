import React from 'react'

export default function Spinner({ size = 40 }) {
  const style = {
    width: size,
    height: size,
    border: `${Math.max(2, Math.floor(size / 8))}px solid rgba(0,0,0,0.1)`,
    borderTopColor: '#646cff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  }

  return <div style={style} aria-hidden="true" />
}
