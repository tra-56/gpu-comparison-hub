import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { gpuData, GPU } from "@/data/gpuData";
import { Search, Edit2, Save, X } from "lucide-react";

interface EditingGPU extends GPU {
  newArchitecture?: string;
}

export default function GPUArchitectureEditor() {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingArchitecture, setEditingArchitecture] = useState("");
  const [gpuList, setGpuList] = useState<GPU[]>(gpuData);

  const filteredGPUs = useMemo(() => {
    return gpuList.filter((gpu) =>
      gpu.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gpu.architecture.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, gpuList]);

  const architectures = useMemo(() => {
    const archs = new Set(gpuList.map((gpu) => gpu.architecture));
    return Array.from(archs).sort();
  }, [gpuList]);

  const handleEditArchitecture = (gpu: GPU) => {
    setEditingId(gpu.id);
    setEditingArchitecture(gpu.architecture);
  };

  const handleSaveArchitecture = (gpuId: string) => {
    setGpuList((prevList) =>
      prevList.map((gpu) =>
        gpu.id === gpuId ? { ...gpu, architecture: editingArchitecture } : gpu
      )
    );
    setEditingId(null);
    setEditingArchitecture("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingArchitecture("");
  };

  const handleBatchUpdateArchitecture = (oldArch: string, newArch: string) => {
    setGpuList((prevList) =>
      prevList.map((gpu) =>
        gpu.architecture === oldArch ? { ...gpu, architecture: newArch } : gpu
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Edit2 className="h-5 w-5" />
            显卡架构编辑管理
          </CardTitle>
          <CardDescription>
            编辑每个显卡的架构信息，支持批量更新
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                placeholder="搜索显卡名称或架构..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setEditingId(null);
              }}
            >
              重置
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Batch Update Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">批量更新架构</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm font-medium">原架构</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择原架构" />
                </SelectTrigger>
                <SelectContent>
                  {architectures.map((arch) => (
                    <SelectItem key={arch} value={arch}>
                      {arch}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">新架构</label>
              <Input placeholder="输入新架构名称" />
            </div>
            <div className="flex items-end">
              <Button className="w-full">批量更新</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* GPU List Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            显卡列表 ({filteredGPUs.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[150px]">显卡名称</TableHead>
                  <TableHead className="min-w-[100px]">制造商</TableHead>
                  <TableHead className="min-w-[120px]">当前架构</TableHead>
                  <TableHead className="min-w-[100px]">发布年份</TableHead>
                  <TableHead className="min-w-[120px]">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredGPUs.map((gpu) => (
                  <TableRow key={gpu.id}>
                    <TableCell className="font-semibold">{gpu.name}</TableCell>
                    <TableCell>{gpu.manufacturer}</TableCell>
                    <TableCell>
                      {editingId === gpu.id ? (
                        <Input
                          value={editingArchitecture}
                          onChange={(e) => setEditingArchitecture(e.target.value)}
                          className="h-8"
                          autoFocus
                        />
                      ) : (
                        <span className="inline-block px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-sm">
                          {gpu.architecture}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>{gpu.releaseYear}</TableCell>
                    <TableCell>
                      {editingId === gpu.id ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="default"
                            onClick={() => handleSaveArchitecture(gpu.id)}
                            className="h-8"
                          >
                            <Save className="h-3 w-3 mr-1" />
                            保存
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCancelEdit}
                            className="h-8"
                          >
                            <X className="h-3 w-3 mr-1" />
                            取消
                          </Button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditArchitecture(gpu)}
                          className="h-8"
                        >
                          <Edit2 className="h-3 w-3 mr-1" />
                          编辑
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">架构统计</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {architectures.slice(0, 8).map((arch) => {
              const count = gpuList.filter((gpu) => gpu.architecture === arch).length;
              return (
                <div key={arch} className="p-3 bg-slate-50 dark:bg-slate-800 rounded">
                  <p className="text-sm font-medium">{arch}</p>
                  <p className="text-2xl font-bold text-blue-600">{count}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Export Data */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">导出数据</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            onClick={() => {
              const dataStr = JSON.stringify(gpuList, null, 2);
              const dataBlob = new Blob([dataStr], { type: "application/json" });
              const url = URL.createObjectURL(dataBlob);
              const link = document.createElement("a");
              link.href = url;
              link.download = "gpu-data.json";
              link.click();
            }}
          >
            导出为 JSON
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
