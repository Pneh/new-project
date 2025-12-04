import React from 'react';

const SeverityBadge = ({ severity, score }) => {
    const getColor = (sev) => {
        if (!sev) return 'var(--severity-none)';
        switch (sev.toUpperCase()) {
            case 'CRITICAL': return 'var(--severity-critical)';
            case 'HIGH': return 'var(--severity-high)';
            case 'MEDIUM': return 'var(--severity-medium)';
            case 'LOW': return 'var(--severity-low)';
            default: return 'var(--severity-none)';
        }
    };

    const color = getColor(severity);

    return (
        <span
            className="badge"
            style={{
                backgroundColor: `${color}20`, // 20% opacity
                color: color,
                border: `1px solid ${color}40`
            }}
        >
            {severity || 'UNKNOWN'} {score ? `• ${score}` : ''}
        </span>
    );
};

export default SeverityBadge;
