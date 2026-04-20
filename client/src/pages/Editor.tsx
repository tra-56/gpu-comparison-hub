import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import GPUArchitectureEditor from "@/components/GPUArchitectureEditor";
import { Settings, Home } from "lucide-react";

export default function Editor() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur dark:bg-slate-950/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Settings className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold">GPU 显卡管理中心</h1>
                <p className="text-sm text-slate-500">编辑显卡架构和参数</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <Home className="h-4 w-4" />
              返回首页
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <GPUArchitectureEditor />
      </main>

      {/* Footer */}
      <footer className="border-t bg-slate-50 dark:bg-slate-950 py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500">
          <p>GPU 显卡对比中心 © 2026 | 管理界面</p>
        </div>
      </footer>
    </div>
  );
}
