import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { gpuData } from "@/data/gpuData";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Zap } from "lucide-react";

export function EnhancedPerformanceChart() {
  // 按年份和制造商统计性能演进
  const performanceTrendData = useMemo(() => {
    const yearMap: Record<number, Record<string, number>> = {};

    gpuData.forEach((gpu) => {
      if (!yearMap[gpu.releaseYear]) {
        yearMap[gpu.releaseYear] = { NVIDIA: 0, AMD: 0, Intel: 0, "3DFX": 0 };
      }
      const fp32Value = parseFloat(gpu.fp32);
      yearMap[gpu.releaseYear][gpu.manufacturer] = Math.max(
        yearMap[gpu.releaseYear][gpu.manufacturer],
        fp32Value
      );
    });

    return Object.entries(yearMap)
      .sort(([yearA], [yearB]) => parseInt(yearA) - parseInt(yearB))
      .map(([year, data]) => ({
        year: parseInt(year),
        ...data,
      }));
  }, []);

  // 按制造商统计显卡数量
  const manufacturerDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    gpuData.forEach((gpu) => {
      counts[gpu.manufacturer] = (counts[gpu.manufacturer] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, []);

  // 按架构统计性能
  const architecturePerformance = useMemo(() => {
    const archMap: Record<string, { count: number; avgFp32: number }> = {};

    gpuData.forEach((gpu) => {
      if (!archMap[gpu.architecture]) {
        archMap[gpu.architecture] = { count: 0, avgFp32: 0 };
      }
      archMap[gpu.architecture].count++;
      archMap[gpu.architecture].avgFp32 += parseFloat(gpu.fp32);
    });

    return Object.entries(archMap)
      .map(([arch, data]) => ({
        architecture: arch,
        count: data.count,
        avgFp32: (data.avgFp32 / data.count).toFixed(2),
      }))
      .sort((a, b) => parseFloat(b.avgFp32) - parseFloat(a.avgFp32))
      .slice(0, 15);
  }, []);

  const COLORS = ["#10b981", "#ef4444", "#3b82f6", "#f59e0b"];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <CardTitle>性能分析与趋势</CardTitle>
          </div>
          <Zap className="h-5 w-5 text-slate-400" />
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="trend" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="trend">性能演进</TabsTrigger>
            <TabsTrigger value="distribution">制造商分布</TabsTrigger>
            <TabsTrigger value="architecture">架构对比</TabsTrigger>
          </TabsList>

          {/* Performance Trend */}
          <TabsContent value="trend" className="space-y-4">
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="NVIDIA"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: "#10b981", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="AMD"
                    stroke="#ef4444"
                    strokeWidth={3}
                    dot={{ fill: "#ef4444", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Intel"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="3DFX"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    dot={{ fill: "#f59e0b", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-slate-600">
              展示各制造商显卡性能在 1995-2026 年间的演进趋势，反映了图形技术的飞跃式进步。
            </p>
          </TabsContent>

          {/* Manufacturer Distribution */}
          <TabsContent value="distribution" className="space-y-4">
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={manufacturerDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {manufacturerDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {manufacturerDistribution.map((item, idx) => (
                <div
                  key={item.name}
                  className="rounded-lg p-3 text-center"
                  style={{ backgroundColor: COLORS[idx % COLORS.length] + "20" }}
                >
                  <div className="text-2xl font-bold" style={{ color: COLORS[idx % COLORS.length] }}>
                    {item.value}
                  </div>
                  <div className="text-sm text-slate-600">{item.name}</div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Architecture Performance */}
          <TabsContent value="architecture" className="space-y-4">
            <div className="h-96 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={architecturePerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#64748b" />
                  <YAxis dataKey="architecture" type="category" stroke="#64748b" width={120} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="avgFp32" fill="#3b82f6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-slate-600">
              显示各架构的平均 FP32 性能，帮助了解不同技术代的性能水平。
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
