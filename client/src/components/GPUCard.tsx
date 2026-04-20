import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { GPU } from "@/data/gpuData";
import { Zap, Cpu, HardDrive, Calendar, Sparkles } from "lucide-react";

interface GPUCardProps {
  gpu: GPU;
  isSelected: boolean;
  onSelect: (gpuId: string) => void;
  onViewDetails?: (gpu: GPU) => void;
}

export function GPUCard({ gpu, isSelected, onSelect, onViewDetails }: GPUCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getManufacturerColor = (manufacturer: string) => {
    switch (manufacturer) {
      case "NVIDIA":
        return "from-green-400 to-green-600";
      case "AMD":
        return "from-red-400 to-red-600";
      case "Intel":
        return "from-blue-400 to-blue-600";
      default:
        return "from-gray-400 to-gray-600";
    }
  };

  const fp32Value = parseFloat(gpu.fp32);
  const performanceLevel =
    fp32Value > 50
      ? "超高性能"
      : fp32Value > 20
      ? "高性能"
      : fp32Value > 5
      ? "中等性能"
      : "入门级";

  const hoverClass = isHovered ? "shadow-lg scale-105" : "shadow-md";
  const selectedClass = isSelected ? "ring-2 ring-blue-500" : "";
  const bgGradient = getManufacturerColor(gpu.manufacturer);
  const opacityClass = isHovered ? "opacity-10" : "";
  const typeClass = gpu.type === "gaming" ? "bg-purple-100" : "bg-orange-100";

  return (
    <Card
      className={`relative overflow-hidden transition-all duration-300 cursor-pointer ${selectedClass} ${hoverClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${bgGradient} transition-opacity duration-300 ${opacityClass}`}
      />

      <CardHeader className="relative pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg line-clamp-2">{gpu.name}</CardTitle>
            <div className="mt-2 flex flex-wrap gap-1">
              <Badge variant="outline" className="text-xs">
                {gpu.manufacturer}
              </Badge>
              <Badge
                variant="secondary"
                className={`text-xs ${typeClass}`}
              >
                {gpu.type === "gaming" ? "游戏" : "计算"}
              </Badge>
            </div>
          </div>
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onSelect(gpu.id)}
            onClick={(e) => e.stopPropagation()}
            className="mt-1"
          />
        </div>
      </CardHeader>

      <CardContent className="relative space-y-3">
        {/* Performance metrics */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 p-2">
            <div className="flex items-center gap-1 text-xs text-slate-600">
              <Zap className="h-3 w-3" />
              FP32
            </div>
            <div className="font-bold text-blue-600">{gpu.fp32}</div>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 p-2">
            <div className="flex items-center gap-1 text-xs text-slate-600">
              <Sparkles className="h-3 w-3" />
              性能水平
            </div>
            <div className="font-bold text-purple-600 text-sm">{performanceLevel}</div>
          </div>
        </div>

        {/* Detailed parameters */}
        <div className="space-y-2 border-t pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-slate-600">
              <Cpu className="h-3 w-3" />
              核心数
            </span>
            <span className="font-semibold">{gpu.cores.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-slate-600">
              <HardDrive className="h-3 w-3" />
              显存
            </span>
            <span className="font-semibold">{gpu.memory}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-slate-600">
              <Calendar className="h-3 w-3" />
              年份
            </span>
            <span className="font-semibold">{gpu.releaseYear}</span>
          </div>
        </div>

        {/* Architecture tag */}
        <div className="pt-2 border-t">
          <Badge variant="outline" className="text-xs w-full text-center">
            {gpu.architecture}
          </Badge>
        </div>

        {/* RT and Tensor cores */}
        {(gpu.rtCores > 0 || gpu.tensorCores > 0) && (
          <div className="grid grid-cols-2 gap-2 text-xs">
            {gpu.rtCores > 0 && (
              <div className="rounded bg-red-50 p-1 text-center">
                <div className="text-red-600 font-semibold">{gpu.rtCores}</div>
                <div className="text-red-600 text-xs">光追核心</div>
              </div>
            )}
            {gpu.tensorCores > 0 && (
              <div className="rounded bg-green-50 p-1 text-center">
                <div className="text-green-600 font-semibold">{gpu.tensorCores}</div>
                <div className="text-green-600 text-xs">张量核心</div>
              </div>
            )}
          </div>
        )}

        {/* Details button on hover */}
        {isHovered && onViewDetails && (
          <button
            onClick={() => onViewDetails(gpu)}
            className="w-full mt-2 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
          >
            查看详情
          </button>
        )}
      </CardContent>
    </Card>
  );
}
