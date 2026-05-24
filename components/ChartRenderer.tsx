
import React from 'react';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ScatterChart, Scatter, ZAxis, Treemap, FunnelChart, Funnel, LabelList,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { ThemeConfig, SlideData } from '../types';
import clsx from 'clsx';

interface ChartRendererProps {
  chartData: NonNullable<SlideData['chartData']>;
  theme: ThemeConfig;
  onClick: () => void;
}

const CustomTooltip = ({ active, payload, label, theme }: any) => {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    const displayValue = typeof value === 'number' ? value : payload[0].payload?.value;
    const displayName = label || payload[0].name || payload[0].payload?.name;

    return (
      <div 
        className="px-3 py-2 rounded shadow-xl text-xs backdrop-blur-md border"
        style={{ 
          backgroundColor: theme.colors.background,
          borderColor: theme.colors.border,
          color: theme.colors.textPrimary
        }}
      >
        <p className="font-bold">{`${displayName || ''}`}</p>
        <p>{`Value : ${displayValue}`}</p>
      </div>
    );
  }
  return null;
};

// Custom Content for Treemap to make it look nicer
const CustomizeTreemapContent = (props: any) => {
  const { root, depth, x, y, width, height, index, payload, theme } = props;
  const colors = theme.colors.chartPalette || [theme.colors.accent, theme.colors.textSecondary];

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        style={{
          fill: colors[index % colors.length],
          stroke: theme.colors.background,
          strokeWidth: 2,
          strokeOpacity: 1,
        }}
      />
      {width > 50 && height > 30 && (
        <text
          x={x + width / 2}
          y={y + height / 2 + 7}
          textAnchor="middle"
          fill={theme.colors.textPrimary}
          fontSize={10}
        >
          {payload.name}
        </text>
      )}
    </g>
  );
};

export const ChartRenderer: React.FC<ChartRendererProps> = ({ chartData, theme, onClick }) => {
  const { type, data } = chartData;
  const gridColor = theme.colors.border;
  const textColor = theme.colors.textPrimary;
  const backgroundColor = theme.colors.background;

  // Use the curated palette for harmony
  const palette = theme.colors.chartPalette || [theme.colors.accent, theme.colors.textSecondary, '#71717a'];
  const primaryColor = palette[0];
  const secondaryColor = palette[1];

  // Aesthetic adjustments based on vibe
  const isMinimal = theme.vibe === 'minimal' || theme.vibe === 'fashion';
  const isTech = theme.vibe === 'tech' || theme.vibe === 'cyber';
  
  const gridOpacity = isMinimal ? 0 : 0.2;
  const axisStroke = isMinimal ? 'transparent' : theme.colors.textSecondary;

  const renderChart = () => {
    switch(type) {
      // --- COMPARISON ---
      case 'bar_horizontal':
        return (
          <BarChart layout="vertical" data={data} margin={{ top: 10, right: 30, left: 40, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={gridOpacity} horizontal={false} />
            <XAxis type="number" stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} axisLine={!isMinimal} tickLine={false} />
            <YAxis dataKey="name" type="category" stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} width={80} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip theme={theme} />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
            <Bar dataKey="value" fill={primaryColor} radius={[0, 4, 4, 0]} animationDuration={1500} />
          </BarChart>
        );
      
      case 'radar':
        return (
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke={gridColor} />
            <PolarAngleAxis dataKey="name" tick={{ fill: textColor, fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 'auto']} tick={false} axisLine={false} />
            <Radar name="Value" dataKey="value" stroke={primaryColor} fill={primaryColor} fillOpacity={0.3} />
            <Tooltip content={<CustomTooltip theme={theme} />} />
          </RadarChart>
        );

      case 'bar_stacked':
        return (
          <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
             <CartesianGrid strokeDasharray={isTech ? "3 3" : "0"} stroke={gridColor} opacity={gridOpacity} vertical={false} />
             <XAxis dataKey="name" stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} tickLine={false} axisLine={!isMinimal} />
             <YAxis stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} tickLine={false} axisLine={false} />
             <Tooltip content={<CustomTooltip theme={theme} />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
             <Bar dataKey="value" stackId="a" fill={primaryColor} radius={[0, 0, 4, 4]} animationDuration={1500} />
             <Bar dataKey="value" stackId="a" fill={secondaryColor} radius={[4, 4, 0, 0]} fillOpacity={0.3} animationDuration={1500} />
          </BarChart>
        );

      // --- TREND ---
      case 'area':
        return (
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={primaryColor} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={primaryColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={gridOpacity} />
            <XAxis dataKey="name" stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} tickLine={false} />
            <YAxis stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip theme={theme} />} />
            <Area type="monotone" dataKey="value" stroke={primaryColor} fillOpacity={1} fill="url(#colorValue)" />
          </AreaChart>
        );

      case 'line':
        return (
          <LineChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={gridOpacity} />
              <XAxis dataKey="name" stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} />
              <YAxis stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} />
              <Tooltip content={<CustomTooltip theme={theme} />} />
              <Line type="monotone" dataKey="value" stroke={primaryColor} strokeWidth={3} dot={{ r: 4, fill: backgroundColor, strokeWidth: 2 }} activeDot={{ r: 6 }} />
          </LineChart>
        );

      // --- DISTRIBUTION / RELATIONSHIP ---
      case 'scatter':
        return (
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={gridOpacity} />
            <XAxis type="category" dataKey="name" name="Category" stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} />
            <YAxis type="number" dataKey="value" name="Value" stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} />
            <ZAxis type="number" dataKey="value" range={[60, 400]} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip theme={theme} />} />
            <Scatter name="Data" data={data} fill={primaryColor} shape="circle" />
          </ScatterChart>
        );

      // --- COMPOSITION ---
      case 'pie':
      case 'donut':
        const innerRadius = type === 'donut' ? 60 : 0;
        return (
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={isTech ? innerRadius + 10 : innerRadius}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={type === 'donut' ? 5 : 0}
                    dataKey="value"
                    stroke="none"
                >
                    {data.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={palette[index % palette.length]} />
                    ))}
                </Pie>
                <Tooltip content={<CustomTooltip theme={theme} />} />
                <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" wrapperStyle={{ fontSize: '10px', color: textColor }} />
            </PieChart>
        );
      
      case 'treemap':
         return (
           <ResponsiveContainer width="100%" height="100%">
             <Treemap
               data={data}
               dataKey="value"
               aspectRatio={4 / 3}
               stroke={backgroundColor}
               fill="#8884d8"
               content={<CustomizeTreemapContent theme={theme} />}
             >
               <Tooltip content={<CustomTooltip theme={theme} />} />
             </Treemap>
           </ResponsiveContainer>
         );

      // --- FLOW ---
      case 'funnel':
        return (
          <FunnelChart>
             <Tooltip content={<CustomTooltip theme={theme} />} />
             <Funnel
               dataKey="value"
               data={data}
               isAnimationActive
             >
               <LabelList position="right" fill={textColor} stroke="none" dataKey="name" fontSize={10} />
               {data.map((entry: any, index: number) => (
                   <Cell key={`cell-${index}`} fill={palette[index % palette.length]} fillOpacity={1 - (index * 0.1)} />
               ))}
             </Funnel>
          </FunnelChart>
        );

      // --- DEFAULT (BAR) ---
      default:
        return (
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray={isTech ? "3 3" : "0"} stroke={gridColor} opacity={gridOpacity} vertical={false} />
                <XAxis dataKey="name" stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} tickLine={false} axisLine={!isMinimal} />
                <YAxis stroke={axisStroke} tick={{ fill: textColor, fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip theme={theme} />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                <Bar dataKey="value" fill={primaryColor} radius={theme.borderRadius === 'rounded-none' ? [0,0,0,0] : [4, 4, 0, 0]} animationDuration={1500} />
            </BarChart>
        );
    }
  };

  return (
    <div 
      className={clsx(
        "w-full h-full relative group cursor-pointer transition-all duration-300",
        "hover:ring-2 hover:ring-offset-2 hover:ring-offset-black/50 hover:ring-blue-500/50 rounded-lg"
      )}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
        {/* Edit Hint Overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity rounded-lg pointer-events-none">
            <span className="bg-white text-black px-3 py-1 rounded-full text-xs font-medium transform translate-y-2 group-hover:translate-y-0 transition-transform">
                Edit Data
            </span>
        </div>

        <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
        </ResponsiveContainer>
    </div>
  );
};
