import re

def calculate_performance_ratios(file_path):
    """
    計算所有顯卡相對於 GTX 1080 的性能倍率
    GTX 1080 的 FP32 性能為 8.87 TFLOPS
    """
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # GTX 1080 的基準性能
    gtx_1080_fp32 = 8.87
    
    # 提取所有 GPU 的 FP32 性能
    gpu_blocks = re.findall(r'\{[^}]*fp32: "[^"]*"[^}]*\}', content, re.DOTALL)
    
    # 為每個 GPU 塊添加 performanceRatio 字段
    for gpu_block in gpu_blocks:
        # 提取 FP32 值
        fp32_match = re.search(r'fp32: "([^"]+)"', gpu_block)
        if fp32_match:
            fp32_str = fp32_match.group(1)
            # 解析 FP32 值（格式為 "X.XXX TFLOPS"）
            try:
                fp32_value = float(fp32_str.replace(' TFLOPS', '').strip())
                ratio = fp32_value / gtx_1080_fp32
                
                # 格式化比率為 x.XX 格式
                ratio_str = f"x{ratio:.2f}"
                
                # 在 GPU 塊中添加 performanceRatio 字段
                # 在 fp32 字段後添加
                updated_block = gpu_block.replace(
                    f'fp32: "{fp32_str}"',
                    f'fp32: "{fp32_str}",\n    performanceRatio: "{ratio_str}"'
                )
                
                content = content.replace(gpu_block, updated_block)
            except ValueError:
                pass
    
    # 更新 GPU 接口定義以包含 performanceRatio 字段
    # 在 fp32 字段後添加 performanceRatio 字段定義
    interface_pattern = r'(fp32: string;)'
    if re.search(interface_pattern, content):
        content = re.sub(
            interface_pattern,
            r'\1\n  performanceRatio: string;',
            content
        )
    
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print("Successfully added performance ratios to all GPUs")

if __name__ == '__main__':
    gpu_data_file = '/home/ubuntu/gpu_comparison_hub/client/src/data/gpuData.ts'
    calculate_performance_ratios(gpu_data_file)
