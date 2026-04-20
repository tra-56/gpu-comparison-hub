import { useMemo, useState } from "react";
import { Trophy, TrendingUp, ChevronDown, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { gpuData } from "@/data/gpuData";

type SortBy = "fp32" | "cores" | "memory" | "year";

export function PerformanceLeaderboard() {
  const [sortBy, setSortBy] = useState<SortBy>("fp32");
  const [showAllEras, setShowAllEras] = useState(false);

  const rankings = useMemo(() => {
    const filtered = showAllEras 
      ? gpuData 
      : gpuData.filter(gpu => gpu.era === 'ai');

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "fp32":
          return parseFloat(b.fp32) - parseFloat(a.fp32);
        case "cores":
          return b.cores - a.cores;
        case "memory":
          const memA = parseInt(a.memory.split("-")[0]) || 0;
          const memB = parseInt(b.memory.split("-")[0]) || 0;
          return memB - memA;
        case "year":
          return b.releaseYear - a.releaseYear;
        default:
          return 0;
      }
    });

    return sorted.slice(0, 100);
  }, [sortBy, showAllEras]);

  const rankingsByEra = useMemo(() => {
    if (!showAllEras) return null;

    const grouped: Record<string, typeof gpuData> = {
      ai: [],
      golden: [],
      mythical: [],
    };

    rankings.forEach(gpu => {
      if (gpu.era === 'ai') grouped.ai.push(gpu);
      else if (gpu.era === 'golden') grouped.golden.push(gpu);
      else if (gpu.era === 'mythical') grouped.mythical.push(gpu);
    });

    return grouped;
  }, [rankings, showAllEras]);

  // 品牌配色方案 - 卡普空式設計
  const getBrandStyle = (manufacturer: string) => {
    const styles: Record<string, { bg: string; border: string; text: string; icon: string }> = {
      NVIDIA: {
        bg: "bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/30",
        border: "border-l-4 border-emerald-500",
        text: "text-emerald-700 dark:text-emerald-300",
        icon: "🟢",
      },
      AMD: {
        bg: "bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30",
        border: "border-l-4 border-red-500",
        text: "text-red-700 dark:text-red-300",
        icon: "🔴",
      },
      Intel: {
        bg: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30",
        border: "border-l-4 border-blue-500",
        text: "text-blue-700 dark:text-blue-300",
        icon: "🔵",
      },
      "3DFX": {
        bg: "bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-purple-950/30 dark:via-pink-950/30 dark:to-orange-950/30",
        border: "border-l-4 border-transparent bg-clip-padding" ,
        text: "text-purple-700 dark:text-purple-300",
        icon: "🌈",
      },
    };
    return styles[manufacturer] || styles.Intel;
  };

  const getEraLabel = (era: string) => {
    switch (era) {
      case "mythical":
        return "神话纪元 (1995-2005)";
      case "golden":
        return "黄金纪元 (2006-2018)";
      case "ai":
        return "AI 纪元 (2019-现在)";
      default:
        return era;
    }
  };

  const getEraColor = (era: string) => {
    switch (era) {
      case "mythical":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300";
      case "golden":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
      case "ai":
        return "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPerformanceRatioBadge = (ratio: string) => {
    const ratioNum = parseFloat(ratio.replace('x', ''));
    let color = "bg-gray-100 text-gray-800";
    
    if (ratioNum >= 5) {
      color = "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 font-bold";
    } else if (ratioNum >= 2) {
      color = "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 font-semibold";
    } else if (ratioNum >= 1) {
      color = "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
    } else if (ratioNum >= 0.1) {
      color = "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300";
    } else {
      color = "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 text-xs";
    }
    
    return color;
  };

  const renderTable = (data: typeof gpuData, startIndex = 0) => (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 border-b border-slate-200 dark:border-slate-700">
            <th className="px-4 py-3 text-left font-bold text-slate-700 dark:text-slate-300">排名</th>
            <th className="px-4 py-3 text-left font-bold text-slate-700 dark:text-slate-300">品牌</th>
            <th className="px-4 py-3 text-left font-bold text-slate-700 dark:text-slate-300">显卡名称</th>
            <th className="px-4 py-3 text-center font-bold text-slate-700 dark:text-slate-300">性能倍率</th>
            <th className="px-4 py-3 text-right font-bold text-slate-700 dark:text-slate-300">FP32 算力</th>
            <th className="px-4 py-3 text-right font-bold text-slate-700 dark:text-slate-300">核心数</th>
            <th className="px-4 py-3 text-right font-bold text-slate-700 dark:text-slate-300">显存</th>
            <th className="px-4 py-3 text-right font-bold text-slate-700 dark:text-slate-300">发布年份</th>
          </tr>
        </thead>
        <tbody>
          {data.map((gpu, index) => {
            const brandStyle = getBrandStyle(gpu.manufacturer);
            return (
              <tr
                key={gpu.id}
                className={`${brandStyle.bg} ${brandStyle.border} transition-all hover:shadow-md border-b border-slate-100 dark:border-slate-700 ${
                  index < 3 ? "ring-1 ring-yellow-300 dark:ring-yellow-600" : ""
                }`}
              >
                <td className="px-4 py-3 font-bold">
                  <div className="flex items-center gap-2">
                    {index === 0 && <span className="text-2xl">🥇</span>}
                    {index === 1 && <span className="text-2xl">🥈</span>}
                    {index === 2 && <span className="text-2xl">🥉</span>}
                    {index > 2 && (
                      <span className="font-bold text-slate-600 dark:text-slate-400">
                        #{startIndex + index + 1}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{brandStyle.icon}</span>
                    <span className={`font-bold ${brandStyle.text}`}>
                      {gpu.manufacturer}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                  {gpu.name}
                </td>
                <td className="px-4 py-3 text-center">
                  <Badge className={`${getPerformanceRatioBadge(gpu.performanceRatio)} border-0 text-lg px-3 py-1`}>
                    <Zap className="h-3 w-3 mr-1 inline" />
                    {gpu.performanceRatio}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right font-semibold text-blue-600 dark:text-blue-400">
                  {gpu.fp32}
                </td>
                <td className="px-4 py-3 text-right text-slate-600 dark:text-slate-400">
                  {gpu.cores.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right text-slate-600 dark:text-slate-400">
                  {gpu.memory}
                </td>
                <td className="px-4 py-3 text-right text-slate-600 dark:text-slate-400">
                  {gpu.releaseYear}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <Card className="border-slate-200 dark:border-slate-700">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <Trophy className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <CardTitle className="text-xl">性能排行榜 TOP 100</CardTitle>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {!showAllEras && "基准: GTX 1080 (1.0x) | 仅显示 AI 纪元"}
              </p>
            </div>
          </div>
          <TrendingUp className="h-5 w-5 text-slate-400" />
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <Tabs defaultValue="fp32" className="w-full">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <TabsList className="grid grid-cols-4 gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              <TabsTrigger value="fp32" onClick={() => setSortBy("fp32")} className="text-sm">
                FP32 算力
              </TabsTrigger>
              <TabsTrigger value="cores" onClick={() => setSortBy("cores")} className="text-sm">
                核心数
              </TabsTrigger>
              <TabsTrigger value="memory" onClick={() => setSortBy("memory")} className="text-sm">
                显存
              </TabsTrigger>
              <TabsTrigger value="year" onClick={() => setSortBy("year")} className="text-sm">
                最新发布
              </TabsTrigger>
            </TabsList>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAllEras(!showAllEras)}
              className="flex items-center gap-2 border-slate-300 dark:border-slate-600"
            >
              {showAllEras ? "🎯 仅 AI 纪元" : "📜 查看全历史"}
              <ChevronDown className={`h-4 w-4 transition-transform ${showAllEras ? "rotate-180" : ""}`} />
            </Button>
          </div>

          {["fp32", "cores", "memory", "year"].map((tab) => (
            <TabsContent key={tab} value={tab} className="space-y-6 mt-6">
              {showAllEras && rankingsByEra ? (
                <>
                  {["ai", "golden", "mythical"].map((era) => {
                    const eraData = rankingsByEra[era as keyof typeof rankingsByEra];
                    if (eraData.length === 0) return null;

                    return (
                      <div key={era} className="space-y-3">
                        <div className="flex items-center gap-3 px-2">
                          <Badge className={`${getEraColor(era)} text-sm px-3 py-1`}>
                            {getEraLabel(era)}
                          </Badge>
                          <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                            {eraData.length} 张显卡
                          </span>
                        </div>
                        {renderTable(eraData)}
                      </div>
                    );
                  })}
                </>
              ) : (
                renderTable(rankings)
              )}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
