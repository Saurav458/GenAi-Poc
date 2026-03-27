"use client";

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";

export function PlanPieChart() {
    const data = [
        { name: "Free", value: 400 },
        { name: "Pro", value: 300 },
        { name: "Enterprise", value: 200 },
    ];

    const COLORS = ["#60a5fa", "#34d399", "#fbbf24"];

    return (
        <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie data={data} dataKey="value" outerRadius={100}>
                        {data.map((_, i) => (
                            <Cell key={i} fill={COLORS[i]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}