import { useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { gpuData } from "@/data/gpuData";

export function PerformanceChart() {
  // 按年份统计性能演进
  const performanceTrend = useMemo(() => {
    const yearData: Record<number, { year: number; nvidia: number; amd: number; intel: number; count: number }> = {};

    gpuData.forEach((gpu) => {
      if (!yearData[gpu.releaseYear]) {
        yearData[gpu.releaseYear] = { year: gpu.releaseYear, nvidia: 0, amd: 0, intel: 0, count: 0 };
      }
      const fp32Value = parseFloat(gpu.fp32);
      if (!isNaN(fp32Value)) {
        if (gpu.manufacturer === "NVIDIA") yearData[gpu.releaseYear].nvidia += fp32Value;
        else if (gpu.manufacturer === "AMD") yearData[gpu.releaseYear].amd += fp32Value;
        else if (gpu.manufacturer === "Intel") yearData[gpu.releaseYear].intel += fp32Value;
        yearData[gpu.releaseYear].count += 1;
      }
    });

    return Object.values(yearData)
      .sort((a, b) => a.year - b.year)
      .map((d) => ({
        year: d.year,
        nvidia: Math.round(d.nvidia / Math.max(1, gpuData.filter((g) => g.manufacturer === "NVIDIA" && g.releaseYear === d.year).length)),
        amd: Math.round(d.amd / Math.max(1, gpuData.filter((g) => g.manufacturer === "AMD" && g.releaseYear === d.year).length)),
        intel: Math.round(d.intel / Math.max(1, gpuData.filter((g) => g.manufacturer === "Intel" && g.releaseYear === d.year).length)),
      }));
  }, []);

  // 按架构统计显卡数量
  const architectureCount = useMemo(() => {
    const archData: Record<string, { architecture: string; count: number; avgFp32: number }> = {};

    gpuData.forEach((gpu) => {
      if (!archData[gpu.architecture]) {
        archData[gpu.architecture] = { architecture: gpu.architecture, count: 0, avgFp32: 0 };
      }
      archData[gpu.architecture].count += 1;
      const fp32Value = parseFloat(gpu.fp32);
      if (!isNaN(fp32Value)) {
        archData[gpu.architecture].avgFp32 += fp32Value;
      }
    });

    return Object.values(archData)
      .map((d) => ({
        ...d,
        avgFp32: Math.round(d.avgFp32 / d.count),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15);
  }, []);

  // 按制造商和类型统计
  const manufacturerStats = useMemo(() => {
    const stats = [
      {
        name: "NVIDIA",
        gaming: gpuData.filter((g) => g.manufacturer === "NVIDIA" && g.type === "gaming").length,
        compute: gpuData.filter((g) => g.manufacturer === "NVIDIA" && g.type === "compute").length,
      },
      {
        name: "AMD",
        gaming: gpuData.filter((g) => g.manufacturer === "AMD" && g.type === "gaming").length,
        compute: gpuData.filter((g) => g.manufacturer === "AMD" && g.type === "compute").length,
      },
      {
        name: "Intel",
        gaming: gpuData.filter((g) => g.manufacturer === "Intel" && g.type === "gaming").length,
        compute: gpuData.filter((g) => g.manufacturer === "Intel" && g.type === "compute").length,
      },
    ];
    return stats;
  }, []);

  // 核心数 vs FP32 性能散点图
  const performanceScatter = useMemo(() => {
    return gpuData
      .filter((g) => {
        const fp32Value = parseFloat(g.fp32);
        return !isNaN(fp32Value) && g.cores > 0;
      })
      .map((g) => ({
        cores: g.cores,
        fp32: parseFloat(g.fp32),
        name: g.name,
        manufacturer: g.manufacturer,
      }))
      .slice(0, 100);
  }, []);

  return (
    <div className="space-y-6">
      <Tabs defaultValue="trend" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trend">性能演进</TabsTrigger>
          <TabsTrigger value="architecture">架构分布</TabsTrigger>
          <TabsTrigger value="manufacturer">制造商对比</TabsTrigger>
          <TabsTrigger value="scatter">核心数对标</TabsTrigger>
        </TabsList>

        {/* 性能演进趋势 */}
        <TabsContent value="trend" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>2000-2026 年 GPU 性能演进趋势</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={performanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="nvidia" stroke="#76b900" strokeWidth={2} name="NVIDIA 平均 FP32" />
                  <Line type="monotone" dataKey="amd" stroke="#ed1c24" strokeWidth={2} name="AMD 平均 FP32" />
                  <Line type="monotone" dataKey="intel" stroke="#0071c5" strokeWidth={2} name="Intel 平均 FP32" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 架构分布 */}
        <TabsContent value="architecture" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>主流架构显卡数量分布</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={architectureCount}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="architecture" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" name="显卡数量" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 制造商对比 */}
        <TabsContent value="manufacturer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>制造商产品线对比</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={manufacturerStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="gaming" fill="#8b5cf6" name="游戏卡" />
                  <Bar dataKey="compute" fill="#ec4899" name="计算卡" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 核心数 vs 性能 */}
        <TabsContent value="scatter" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>GPU 核心数与 FP32 性能关系</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="cores" name="核心数" />
                  <YAxis dataKey="fp32" name="FP32 (TFLOPS)" />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter name="NVIDIA" data={performanceScatter.filter((d) => d.manufacturer === "NVIDIA")} fill="#76b900" />
                  <Scatter name="AMD" data={performanceScatter.filter((d) => d.manufacturer === "AMD")} fill="#ed1c24" />
                  <Scatter name="Intel" data={performanceScatter.filter((d) => d.manufacturer === "Intel")} fill="#0071c5" />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
