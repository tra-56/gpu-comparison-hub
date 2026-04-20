
import re

def add_era_to_gpus_regex(file_path):
    print(f"Starting to process {file_path}")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    print("File read successfully.")

    def replace_gpu_block(match):
        gpu_block = match.group(0)
        release_year_match = re.search(r'releaseYear: (\d{4}),', gpu_block)
        if not release_year_match:
            return gpu_block # Should not happen if data is consistent

        release_year = int(release_year_match.group(1))
        era_line = ''
        extra_fields = ''

        if 1995 <= release_year <= 2005:
            era = 'mythical'
            era_line = f'    era: \'{era}\','
            if 'interface:' not in gpu_block: # Check if field already exists
                extra_fields += '    interface: \'PCI/AGP\','
        elif 2006 <= release_year <= 2018:
            era = 'golden'
            era_line = f'    era: \'{era}\','
            if 'directX:' not in gpu_block:
                extra_fields += '    directX: \'DX10/11/12\','
        elif 2019 <= release_year:
            era = 'ai'
            era_line = f'    era: \'{era}\','
            if 'rayTracing:' not in gpu_block:
                extra_fields += '    rayTracing: \'GenX RT Cores\','
            if 'aiPerformance:' not in gpu_block:
                extra_fields += '    aiPerformance: \'Tensor Cores\','
        else:
            # For GPUs outside defined eras, or if era already exists, just return the block
            if 'era:' in gpu_block:
                return gpu_block
            else:
                # If no era is defined, and it's outside known ranges, we might need a default or skip
                # For now, let's just return the block without an era
                return gpu_block

        # Insert era_line and extra_fields right after releaseYear
        # Find the position of releaseYear: XXXX,
        insertion_point_match = re.search(r'(    releaseYear: \d{4},)', gpu_block)
        if insertion_point_match:
            insertion_point = insertion_point_match.end()
            # Check if era is already present to avoid duplication
            if 'era:' not in gpu_block:
                new_gpu_block = gpu_block[:insertion_point] + '\n' + era_line + gpu_block[insertion_point:]
            else:
                new_gpu_block = gpu_block
            
            # Insert extra fields if they don't exist
            if extra_fields:
                # Find the last field before the closing brace of the GPU object
                # This regex looks for the last line that is not a closing brace or an empty line
                last_field_match = re.search(r'(\s*[^\n}]+,\s*)\n\s*}', new_gpu_block, re.DOTALL)
                if last_field_match:
                    insert_pos = last_field_match.end(1)
                    new_gpu_block = new_gpu_block[:insert_pos] + '\n' + extra_fields + new_gpu_block[insert_pos:]
                else:
                    # Fallback if no fields before closing brace, append before closing brace
                    new_gpu_block = new_gpu_block.replace('}', f'{extra_fields}\n}}')
            return new_gpu_block
        return gpu_block

    # Use a regex to find each GPU object block
    # This regex looks for an opening brace '{' followed by content, and then a closing brace '}'
    # It tries to be smart about nested braces by using a non-greedy match and looking for the comma after the object
    # Or the end of the array
    updated_content = re.sub(r'\{\s*id: "[^"]+",\s*[\s\S]*?releaseYear: \d{4},[\s\S]*?\}', replace_gpu_block, content)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(updated_content)
    print(f"Successfully updated eras and era-specific fields in {file_path}")

if __name__ == '__main__':
    gpu_data_file = '/home/ubuntu/gpu_comparison_hub/client/src/data/gpuData.ts'
    add_era_to_gpus_regex(gpu_data_file)
