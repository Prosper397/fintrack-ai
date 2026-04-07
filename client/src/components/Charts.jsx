// Visualisation 

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

function Charts({ data }) {
    //Transformation des données pr le camenbert
    const processData = () => {
        const stats = {};
        data.forEach(item => {
            stats[item.category] = (stats[item.category] || 0) + item.amount;
        });
        return Object.keys(stats).map(name => ({ name, value: stats[name] }));
    };
    return (
        <div style={{ height:'250px', width:'100%', marginBottom: '20px' }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie data={processData()} innerRadius={60} outerRadius={80} dataKey="value">
                        {processData().map((entry, index) => (
                            <cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/>
                        ))}

                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}

export default Charts;