import re

def process_gpu_data(input_file, output_file):
    with open(input_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    new_lines = []
    in_gpu_object = False
    current_gpu = {}

    for line in lines:
        if '{' in line and 'id:' in line:
            in_gpu_object = True
            current_gpu = {'lines': [line]}
        elif '}' in line and in_gpu_object:
            in_gpu_object = False
            current_gpu['lines'].append(line)

            release_year_line = next((l for l in current_gpu['lines'] if 'releaseYear:' in l), None)
            if release_year_line:
                match = re.search(r'releaseYear: (\d{4})',
                                  release_year_line)
                if match:
                    release_year = int(match.group(1))
                    era = None
                    interface = None
                    directx = None
                    raytracing = None
                    ai_performance = None

                    if 1995 <= release_year <= 2005:
                        era = 'mythical'
                        interface = 'PCI/AGP'
                    elif 2006 <= release_year <= 2018:
                        era = 'golden'
                        directx = 'DX10/11/12'
                    elif 2019 <= release_year:
                        era = 'ai'
                        raytracing = 'GenX RT Cores'
                        ai_performance = 'Tensor Cores'

                    if era:
                        # Find the line with releaseYear and insert the era and other fields after it
                        for i, l in enumerate(current_gpu['lines']):
                            if 'releaseYear:' in l:
                                insertion_point = i + 1
                                if not any('era:' in line for line in current_gpu['lines']):
                                    current_gpu['lines'].insert(insertion_point, f'    era: \'{era}\',\n')
                                if interface and not any('interface:' in line for line in current_gpu['lines']):
                                    current_gpu['lines'].insert(insertion_point + 1, f'    interface: \'{interface}\',\n')
                                if directx and not any('directX:' in line for line in current_gpu['lines']):
                                    current_gpu['lines'].insert(insertion_point + 1, f'    directX: \'{directx}\',\n')
                                if raytracing and not any('rayTracing:' in line for line in current_gpu['lines']):
                                    current_gpu['lines'].insert(insertion_point + 1, f'    rayTracing: \'{raytracing}\',\n')
                                if ai_performance and not any('aiPerformance:' in line for line in current_gpu['lines']):
                                    current_gpu['lines'].insert(insertion_point + 2, f'    aiPerformance: \'{ai_performance}\',\n')
                                break

            new_lines.extend(current_gpu['lines'])
            current_gpu = {}
        elif in_gpu_object:
            current_gpu['lines'].append(line)
        else:
            new_lines.append(line)

    with open(output_file, 'w', encoding='utf-8') as f:
        f.writelines(new_lines)

if __name__ == '__main__':
    process_gpu_data('/home/ubuntu/gpu_comparison_hub/client/src/data/gpuData.ts', '/home/ubuntu/gpu_comparison_hub/client/src/data/gpuData_new.ts')
