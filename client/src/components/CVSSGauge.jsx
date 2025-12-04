import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const CVSSGauge = ({ score }) => {
    const data = [{ name: 'Score', value: score, fill: '#fff' }];

    const getColor = (s) => {
        if (s >= 9.0) return 'var(--severity-critical)';
        if (s >= 7.0) return 'var(--severity-high)';
        if (s >= 4.0) return 'var(--severity-medium)';
        if (s > 0.0) return 'var(--severity-low)';
        return 'var(--severity-none)';
    };

    const color = getColor(score);
    data[0].fill = color;

    return (
        <div style={{ width: 120, height: 120, position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="80%"
                    outerRadius="100%"
                    barSize={10}
                    data={data}
                    startAngle={90}
                    endAngle={-270}
                >
                    <PolarAngleAxis type="number" domain={[0, 10]} angleAxisId={0} tick={false} />
                    <RadialBar
                        background
                        clockWise
                        dataKey="value"
                        cornerRadius={10}
                    />
                </RadialBarChart>
            </ResponsiveContainer>
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color }}>{score}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>CVSS</div>
            </div>
        </div>
    );
};

export default CVSSGauge;
