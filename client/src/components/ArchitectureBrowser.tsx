import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { gpuData, GPU } from "@/data/gpuData";
import { Building2, X } from "lucide-react";

interface ArchitectureGroup {
  era: string;
  architectures: string[];
}

export default function ArchitectureBrowser() {
  const [selectedArchitecture, setSelectedArchitecture] = useState<string | null>(null);

  // 按制造商和时代组织架构
  const architecturesByManufacturer = useMemo(() => {
    const map = new Map<string, ArchitectureGroup[]>();

    // NVIDIA 架构按时代分组
    const nvidiaArchitectures: ArchitectureGroup[] = [
      {
        era: "GeForce3/4 时代 (2001-2004)",
        architectures: ["NV20", "NV17", "NV25"],
      },
      {
        era: "GeForce6/7 时代 (2004-2006)",
        architectures: ["NV43", "G71"],
      },
      {
        era: "GeForce8/9 时代 (2006-2009)",
        architectures: ["G86", "G80", "G94", "G92"],
      },
      {
        era: "Fermi 费米时代 (2009-2011)",
        architectures: ["Fermi"],
      },
      {
        era: "Kepler 开普勒时代 (2012-2014)",
        architectures: ["Kepler"],
      },
      {
        era: "Maxwell 麦克斯韦时代 (2014-2016)",
        architectures: ["Maxwell"],
      },
      {
        era: "Pascal 帕斯卡时代 (2016-2017)",
        architectures: ["Pascal"],
      },
      {
        era: "Volta 伏特时代 (2017-2018)",
        architectures: ["Volta"],
      },
      {
        era: "Turing 图灵时代 (2018-2020)",
        architectures: ["Turing"],
      },
      {
        era: "Ampere 安培时代 (2020-2021)",
        architectures: ["Ampere"],
      },
      {
        era: "Ada 洛夫莱斯时代 (2022-2023)",
        architectures: ["Ada"],
      },
      {
        era: "Hopper 霍珀时代 (2023-2024)",
        architectures: ["Hopper"],
      },
      {
        era: "Blackwell 布莱克威尔时代 (2024-2026)",
        architectures: ["Blackwell"],
      },
    ];

    // AMD 架构按时代分组
    const amdArchitectures: ArchitectureGroup[] = [
      {
        era: "Radeon 8500/9000 时代 (2001-2003)",
        architectures: ["R200", "R300"],
      },
      {
        era: "Radeon X 系列 (2004-2005)",
        architectures: ["RV380", "R580"],
      },
      {
        era: "Radeon HD 时代 (2006-2009)",
        architectures: ["RV610", "RV670", "RV770"],
      },
      {
        era: "VLIW 架构时代 (2009-2012)",
        architectures: ["VLIW5", "VLIW4"],
      },
      {
        era: "GCN 架构时代 (2012-2019)",
        architectures: ["GCN 1.0", "GCN 2.0", "GCN 3.0", "GCN 4.0", "GCN 5.0"],
      },
      {
        era: "RDNA 架构时代 (2019-2022)",
        architectures: ["RDNA", "RDNA 2", "RDNA 3"],
      },
      {
        era: "CDNA 架构时代 (2020-2024)",
        architectures: ["CDNA 1", "CDNA 2", "CDNA 3", "CDNA 4"],
      },
    ];

    // Intel 架构按时代分组
    const intelArchitectures: ArchitectureGroup[] = [
      {
        era: "GMA 时代 (2004-2009)",
        architectures: ["GMA"],
      },
      {
        era: "HD Graphics 时代 (2010-2015)",
        architectures: ["Sandy Bridge", "Ivy Bridge"],
      },
      {
        era: "Arc 锐炫时代 (2022-2026)",
        architectures: ["Arc A-Series", "Arc B-Series"],
      },
      {
        era: "Gaudi 高迪时代 (2020-2026)",
        architectures: ["Gaudi", "Gaudi 2", "Gaudi 3"],
      },
    ];

    // 3DFX 架构按时代分组
    const dfxArchitectures: ArchitectureGroup[] = [
      {
        era: "Voodoo 巫毒时代 (1996-2000)",
        architectures: ["Voodoo", "Voodoo2", "Banshee", "Voodoo3", "Voodoo4", "Voodoo5"],
      },
    ];

    map.set("NVIDIA", nvidiaArchitectures);
    map.set("AMD", amdArchitectures);
    map.set("Intel", intelArchitectures);
    map.set("3DFX", dfxArchitectures);

    return map;
  }, []);

  // 获取所有架构及其对应的显卡
  const architectureMap = useMemo(() => {
    const map = new Map<string, GPU[]>();
    
    gpuData.forEach((gpu) => {
      if (!map.has(gpu.architecture)) {
        map.set(gpu.architecture, []);
      }
      map.get(gpu.architecture)!.push(gpu);
    });

    return map;
  }, []);

  const selectedGPUs = selectedArchitecture ? architectureMap.get(selectedArchitecture) || [] : [];

  return (
    <>
      {/* 按制造商分组的架构浏览 */}
      <div className="space-y-6">
        {["NVIDIA", "AMD", "Intel", "3DFX"].map((manufacturer) => (
          <Card key={manufacturer}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                {manufacturer} 架构
              </CardTitle>
              <CardDescription>
                按时代划分的 {manufacturer} 显卡架构
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {architecturesByManufacturer.get(manufacturer)?.map((group) => (
                <div key={group.era}>
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {group.era}
                  </h4>
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-6">
                    {group.architectures.map((arch) => {
                      const gpus = architectureMap.get(arch) || [];
                      return (
                        <Button
                          key={arch}
                          variant={gpus.length === 0 ? "ghost" : "outline"}
                          onClick={() => {
                            if (gpus.length > 0) {
                              setSelectedArchitecture(arch);
                            }
                          }}
                          disabled={gpus.length === 0}
                          className="flex flex-col items-center justify-center h-auto py-3 px-2"
                        >
                          <div className="font-semibold text-sm text-center break-words">
                            {arch}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            {gpus.length} 张
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 架构详情对话框 */}
      <Dialog open={selectedArchitecture !== null} onOpenChange={(open) => {
        if (!open) setSelectedArchitecture(null);
      }}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{selectedArchitecture} 架构</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedArchitecture(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
            <DialogDescription>
              共 {selectedGPUs.length} 张显卡
            </DialogDescription>
          </DialogHeader>

          {/* 显卡表格 */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[150px]">显卡名称</TableHead>
                  <TableHead className="min-w-[100px]">制造商</TableHead>
                  <TableHead className="min-w-[80px]">类型</TableHead>
                  <TableHead className="min-w-[80px]">年份</TableHead>
                  <TableHead className="min-w-[80px]">核心数</TableHead>
                  <TableHead className="min-w-[100px]">显存</TableHead>
                  <TableHead className="min-w-[100px]">FP32</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedGPUs.map((gpu) => (
                  <TableRow key={gpu.id}>
                    <TableCell className="font-semibold">{gpu.name}</TableCell>
                    <TableCell>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          gpu.manufacturer === "NVIDIA"
                            ? "bg-green-100 text-green-800"
                            : gpu.manufacturer === "AMD"
                              ? "bg-red-100 text-red-800"
                              : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {gpu.manufacturer}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          gpu.type === "gaming"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {gpu.type === "gaming" ? "游戏" : "计算"}
                      </span>
                    </TableCell>
                    <TableCell>{gpu.releaseYear}</TableCell>
                    <TableCell>{gpu.cores}</TableCell>
                    <TableCell>{gpu.memory}</TableCell>
                    <TableCell>{gpu.fp32}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
