import { useState, useMemo } from "react";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { gpuData } from "@/data/gpuData";

interface FilterOptions {
  search: string;
  manufacturer: string;
  type: string;
  minCores: number;
  maxCores: number;
  minYear: number;
  maxYear: number;
  architecture: string;
}

interface AdvancedFilterProps {
  onFilterChange: (filtered: typeof gpuData) => void;
}

export function AdvancedFilter({ onFilterChange }: AdvancedFilterProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    search: "",
    manufacturer: "all",
    type: "all",
    minCores: 0,
    maxCores: 20000,
    minYear: 2000,
    maxYear: 2026,
    architecture: "all",
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  const architectures = useMemo(() => {
    return Array.from(new Set(gpuData.map((g) => g.architecture))).sort();
  }, []);

  const filteredGPUs = useMemo(() => {
    return gpuData.filter((gpu) => {
      if (
        filters.search &&
        !gpu.name.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }
      if (filters.manufacturer !== "all" && gpu.manufacturer !== filters.manufacturer) {
        return false;
      }
      if (filters.type !== "all" && gpu.type !== filters.type) {
        return false;
      }
      if (gpu.cores < filters.minCores || gpu.cores > filters.maxCores) {
        return false;
      }
      if (gpu.releaseYear < filters.minYear || gpu.releaseYear > filters.maxYear) {
        return false;
      }
      if (filters.architecture !== "all" && gpu.architecture !== filters.architecture) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const handleReset = () => {
    setFilters({
      search: "",
      manufacturer: "all",
      type: "all",
      minCores: 0,
      maxCores: 20000,
      minYear: 2000,
      maxYear: 2026,
      architecture: "all",
    });
  };

  const activeFilters = useMemo(() => {
    const active = [];
    if (filters.search) active.push(`搜索: ${filters.search}`);
    if (filters.manufacturer !== "all") active.push(`品牌: ${filters.manufacturer}`);
    if (filters.type !== "all") active.push(`类型: ${filters.type === "gaming" ? "游戏卡" : "计算卡"}`);
    if (filters.architecture !== "all") active.push(`架构: ${filters.architecture}`);
    if (filters.minYear > 2000 || filters.maxYear < 2026) {
      active.push(`年份: ${filters.minYear}-${filters.maxYear}`);
    }
    return active;
  }, [filters]);

  // 触发回调
  useMemo(() => {
    onFilterChange(filteredGPUs);
  }, [filteredGPUs, onFilterChange]);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {/* 搜索栏 */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="搜索显卡名称..."
                  value={filters.search}
                  onChange={(e) =>
                    setFilters({ ...filters, search: e.target.value })
                  }
                  className="pl-10"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="gap-2"
              >
                <Filter className="h-4 w-4" />
                高级筛选
              </Button>
              {activeFilters.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                  className="gap-2"
                >
                  <X className="h-4 w-4" />
                  重置
                </Button>
              )}
            </div>

            {/* 快速筛选 */}
            <div className="flex flex-wrap gap-2">
              <Select
                value={filters.manufacturer}
                onValueChange={(value) =>
                  setFilters({ ...filters, manufacturer: value })
                }
              >
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="制造商" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部品牌</SelectItem>
                  <SelectItem value="NVIDIA">NVIDIA</SelectItem>
                  <SelectItem value="AMD">AMD</SelectItem>
                  <SelectItem value="Intel">Intel</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={filters.type}
                onValueChange={(value) =>
                  setFilters({ ...filters, type: value })
                }
              >
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="显卡类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  <SelectItem value="gaming">游戏卡</SelectItem>
                  <SelectItem value="compute">计算卡</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 高级筛选选项 */}
            {showAdvanced && (
              <div className="space-y-4 border-t pt-4">
                {/* 架构筛选 */}
                <div>
                  <label className="text-sm font-medium">GPU 架构</label>
                  <Select
                    value={filters.architecture}
                    onValueChange={(value) =>
                      setFilters({ ...filters, architecture: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择架构" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部架构</SelectItem>
                      {architectures.map((arch) => (
                        <SelectItem key={arch} value={arch}>
                          {arch}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* 核心数范围 */}
                <div>
                  <label className="text-sm font-medium">
                    核心数范围: {filters.minCores} - {filters.maxCores}
                  </label>
                  <Slider
                    value={[filters.minCores, filters.maxCores]}
                    onValueChange={([min, max]) =>
                      setFilters({ ...filters, minCores: min, maxCores: max })
                    }
                    min={0}
                    max={20000}
                    step={100}
                    className="mt-2"
                  />
                </div>

                {/* 发布年份范围 */}
                <div>
                  <label className="text-sm font-medium">
                    发布年份: {filters.minYear} - {filters.maxYear}
                  </label>
                  <Slider
                    value={[filters.minYear, filters.maxYear]}
                    onValueChange={([min, max]) =>
                      setFilters({ ...filters, minYear: min, maxYear: max })
                    }
                    min={2000}
                    max={2026}
                    step={1}
                    className="mt-2"
                  />
                </div>
              </div>
            )}

            {/* 活跃筛选标签 */}
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {activeFilters.map((filter) => (
                  <Badge key={filter} variant="secondary">
                    {filter}
                  </Badge>
                ))}
              </div>
            )}

            {/* 结果统计 */}
            <div className="text-sm text-slate-600">
              找到 <span className="font-semibold text-blue-600">{filteredGPUs.length}</span> 个显卡
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
