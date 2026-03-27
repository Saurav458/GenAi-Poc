"use client";

import {
    LineChart,
    Line,
    XAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export function UsersLineChart() {
    const data = [
        { name: "Jan", users: 400 },
        { name: "Feb", users: 700 },
        { name: "Mar", users: 500 },
        { name: "Apr", users: 900 },
    ];

    return (
        <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
                <LineChart data={data}>
                    <XAxis dataKey="name" />
                    <Tooltip />
                    <Line dataKey="users" stroke="#2563eb" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}