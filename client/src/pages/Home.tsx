import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { gpuData, GPU } from "@/data/gpuData";
import { benchmarkScores } from "@/data/benchmarks";
import { Search, Filter, Zap, Settings } from "lucide-react";
import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import ArchitectureBrowser from "@/components/ArchitectureBrowser";
import { PerformanceChart } from "@/components/PerformanceChart";
import { AdvancedFilter } from "@/components/AdvancedFilter";
import { PerformanceLeaderboard } from "@/components/PerformanceLeaderboard";
import { EnhancedPerformanceChart } from "@/components/EnhancedPerformanceChart";
import { GPUCard } from "@/components/GPUCard";

type FilterType = "all" | "gaming" | "compute";
type ManufacturerType = "all" | "NVIDIA" | "AMD" | "Intel" | "3DFX";

export default function Home() {
  const [, navigate] = useLocation();
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [manufacturer, setManufacturer] = useState<ManufacturerType>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGPUs, setSelectedGPUs] = useState<Set<string>>(new Set());

  const filteredGPUs = useMemo(() => {
    return gpuData.filter((gpu) => {
      const typeMatch = filterType === "all" || gpu.type === filterType;
      const manufacturerMatch = manufacturer === "all" || gpu.manufacturer === manufacturer;
      const searchMatch =
        gpu.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        gpu.architecture.toLowerCase().includes(searchTerm.toLowerCase());

      return typeMatch && manufacturerMatch && searchMatch;
    });
  }, [filterType, manufacturer, searchTerm]);

  const handleSelectGPU = (gpuId: string) => {
    const newSelected = new Set(selectedGPUs);
    if (newSelected.has(gpuId)) {
      newSelected.delete(gpuId);
    } else {
      newSelected.add(gpuId);
    }
    setSelectedGPUs(newSelected);
  };

  const selectedGPUObjects = gpuData.filter((gpu) => selectedGPUs.has(gpu.id));

  const stats = useMemo(() => {
    return {
      total: gpuData.length,
      nvidia: gpuData.filter((g) => g.manufacturer === "NVIDIA").length,
      amd: gpuData.filter((g) => g.manufacturer === "AMD").length,
      intel: gpuData.filter((g) => g.manufacturer === "Intel").length,
      dfx: gpuData.filter((g) => g.manufacturer === "3DFX").length,
      gaming: gpuData.filter((g) => g.type === "gaming").length,
      compute: gpuData.filter((g) => g.type === "compute").length,
    };
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="h-5 w-5 text-blue-600" />
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">GPU 显卡对比中心</h1>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/editor")}
              className="flex items-center gap-2 hover:bg-blue-50 dark:hover:bg-slate-800"
            >
              <Settings className="h-4 w-4" />
              管理显卡
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-2 md:grid-cols-7 mb-6">
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-center border border-slate-200 dark:border-slate-800">
            <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">总数</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-center border border-slate-200 dark:border-slate-800">
            <p className="text-2xl font-bold text-green-600">{stats.nvidia}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">NVIDIA</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-center border border-slate-200 dark:border-slate-800">
            <p className="text-2xl font-bold text-red-600">{stats.amd}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">AMD</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-center border border-slate-200 dark:border-slate-800">
            <p className="text-2xl font-bold text-cyan-600">{stats.intel}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Intel</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-center border border-slate-200 dark:border-slate-800">
            <p className="text-2xl font-bold text-amber-600">{stats.dfx}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">3DFX</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-center border border-slate-200 dark:border-slate-800">
            <p className="text-2xl font-bold text-purple-600">{stats.gaming}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">游戏</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-center border border-slate-200 dark:border-slate-800">
            <p className="text-2xl font-bold text-orange-600">{stats.compute}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">计算</p>
          </div>
        </div>

        {/* Architecture Browser */}
        <ArchitectureBrowser />

        {/* Tabs */}
        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="analytics">数据分析</TabsTrigger>
            <TabsTrigger value="leaderboard">性能排行</TabsTrigger>
            <TabsTrigger value="browse">浏览显卡</TabsTrigger>
            <TabsTrigger value="compare">对比显卡 ({selectedGPUs.size})</TabsTrigger>
            <TabsTrigger value="advanced">高级筛选</TabsTrigger>
          </TabsList>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <EnhancedPerformanceChart />
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <PerformanceLeaderboard />
          </TabsContent>

          {/* Advanced Filter Tab */}
          <TabsContent value="advanced" className="space-y-6">
            <AdvancedFilter onFilterChange={(filtered) => {
              // 可以在这里处理筛选结果
              console.log(`Filtered to ${filtered.length} GPUs`);
            }} />
          </TabsContent>

          {/* Browse Tab */}
          <TabsContent value="browse" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  筛选选项
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="搜索显卡名称或架构..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {/* Type Filter */}
                  <Select value={filterType} onValueChange={(value) => setFilterType(value as FilterType)}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择显卡类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">所有类型</SelectItem>
                      <SelectItem value="gaming">游戏显卡</SelectItem>
                      <SelectItem value="compute">计算显卡</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Manufacturer Filter */}
                  <Select
                    value={manufacturer}
                    onValueChange={(value) => setManufacturer(value as ManufacturerType)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择制造商" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">所有制造商</SelectItem>
                      <SelectItem value="NVIDIA">NVIDIA</SelectItem>
                      <SelectItem value="AMD">AMD</SelectItem>
                      <SelectItem value="Intel">Intel</SelectItem>
                      <SelectItem value="3DFX">3DFX</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setFilterType("all");
                      setManufacturer("all");
                      setSearchTerm("");
                    }}
                  >
                    重置筛选
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedGPUs(new Set(filteredGPUs.map((g) => g.id)))}
                  >
                    全选当前结果
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results Info */}
            <div className="text-sm text-slate-600">
              找到 <span className="font-bold">{filteredGPUs.length}</span> 个显卡
            </div>

            {/* GPU Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredGPUs.map((gpu) => (
                <GPUCard
                  key={gpu.id}
                  gpu={gpu}
                  isSelected={selectedGPUs.has(gpu.id)}
                  onSelect={handleSelectGPU}
                />
              ))}
            </div>
          </TabsContent>

          {/* Compare Tab */}
          <TabsContent value="compare" className="space-y-6">
            {selectedGPUObjects.length === 0 ? (
              <Card>
                <CardContent className="pt-6">
                  <p className="text-center text-slate-500">请先选择要对比的显卡</p>
                </CardContent>
              </Card>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-[150px]">显卡名称</TableHead>
                      <TableHead className="min-w-[100px]">制造商</TableHead>
                      <TableHead className="min-w-[100px]">架构</TableHead>
                      <TableHead className="min-w-[80px]">年份</TableHead>
                      <TableHead className="min-w-[80px]">核心数</TableHead>
                      <TableHead className="min-w-[120px]">显存</TableHead>
                      <TableHead className="min-w-[120px]">FP32</TableHead>
                      <TableHead className="min-w-[120px]">FP16</TableHead>
                      <TableHead className="min-w-[120px]">FP8</TableHead>
                      <TableHead className="min-w-[120px]">FP4</TableHead>
                      {selectedGPUObjects.some((g) => g.rtCores) && (
                        <TableHead className="min-w-[100px]">光追核心</TableHead>
                      )}
                      <TableHead className="min-w-[120px]">3DMark Time Spy</TableHead>
                      <TableHead className="min-w-[120px]">鲁大师分数</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedGPUObjects.map((gpu) => {
                      const scores = benchmarkScores[gpu.id] || {};
                      return (
                      <TableRow key={gpu.id}>
                        <TableCell className="font-semibold">{gpu.name}</TableCell>
                        <TableCell>{gpu.manufacturer}</TableCell>
                        <TableCell>{gpu.architecture}</TableCell>
                        <TableCell>{gpu.releaseYear}</TableCell>
                        <TableCell>{gpu.cores}</TableCell>
                        <TableCell>{gpu.memory}</TableCell>
                        <TableCell>{gpu.fp32}</TableCell>
                        <TableCell>{gpu.fp16}</TableCell>
                        <TableCell>{gpu.fp8}</TableCell>
                        <TableCell>{gpu.fp4}</TableCell>
                        {selectedGPUObjects.some((g) => g.rtCores) && (
                          <TableCell>{gpu.rtCores || "N/A"}</TableCell>
                        )}
                        <TableCell className="text-blue-600 font-semibold">{scores.timeSpyGraphicsScore ? scores.timeSpyGraphicsScore.toLocaleString() : "N/A"}</TableCell>
                        <TableCell className="text-orange-600 font-semibold">{scores.ludashiScore ? scores.ludashiScore.toLocaleString() : "N/A"}</TableCell>
                      </TableRow>
                    );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}

            {selectedGPUObjects.length > 0 && (
              <Button
                variant="outline"
                onClick={() => setSelectedGPUs(new Set())}
                className="w-full"
              >
                清空选择
              </Button>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-slate-50 dark:bg-slate-950 py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500">
          <p>GPU 显卡对比中心 © 2026 | 数据来自官方规格表</p>
        </div>
      </footer>
    </div>
  );
}
