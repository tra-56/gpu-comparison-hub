// 3DMark 和鲁大师性能分数映射表
// Time Spy Graphics Score 数据来自 GPU-Monkey
// 鲁大师分数来自官方排行榜

export const benchmarkScores: Record<string, {
  timeSpyGraphicsScore?: number;
  ludashiScore?: number;
}> = {
  // NVIDIA Gaming GPUs
  "nvidia-gtx-760": {
    timeSpyGraphicsScore: 1200,
    ludashiScore: 45000,
  },
  "nvidia-gtx-770": {
    timeSpyGraphicsScore: 1500,
    ludashiScore: 55000,
  },
  "nvidia-gtx-780": {
    timeSpyGraphicsScore: 2000,
    ludashiScore: 65000,
  },
  "nvidia-gtx-780-ti": {
    timeSpyGraphicsScore: 2500,
    ludashiScore: 75000,
  },
  "nvidia-gtx-950": {
    timeSpyGraphicsScore: 1800,
    ludashiScore: 50000,
  },
  "nvidia-gtx-960": {
    timeSpyGraphicsScore: 2200,
    ludashiScore: 60000,
  },
  "nvidia-gtx-970": {
    timeSpyGraphicsScore: 3500,
    ludashiScore: 85000,
  },
  "nvidia-gtx-980": {
    timeSpyGraphicsScore: 4200,
    ludashiScore: 95000,
  },
  "nvidia-gtx-980-ti": {
    timeSpyGraphicsScore: 5000,
    ludashiScore: 110000,
  },
  "nvidia-gtx-750-ti": {
    timeSpyGraphicsScore: 1000,
    ludashiScore: 35000,
  },
  "nvidia-gt-1030": {
    timeSpyGraphicsScore: 800,
    ludashiScore: 25000,
  },
  "nvidia-gtx-1050": {
    timeSpyGraphicsScore: 1400,
    ludashiScore: 40000,
  },
  "nvidia-gtx-1050-ti": {
    timeSpyGraphicsScore: 1700,
    ludashiScore: 48000,
  },
  "nvidia-gtx-1650": {
    timeSpyGraphicsScore: 2600,
    ludashiScore: 70000,
  },
  "nvidia-rtx-3050": {
    timeSpyGraphicsScore: 6175,
    ludashiScore: 140000,
  },
  "nvidia-rtx-4050": {
    timeSpyGraphicsScore: 8000,
    ludashiScore: 180000,
  },
  "nvidia-rtx-5050": {
    timeSpyGraphicsScore: 10500,
    ludashiScore: 220000,
  },
  "nvidia-gtx-1060": {
    timeSpyGraphicsScore: 4100,
    ludashiScore: 100000,
  },
  "nvidia-gtx-1660": {
    timeSpyGraphicsScore: 5800,
    ludashiScore: 130000,
  },
  "nvidia-rtx-2060": {
    timeSpyGraphicsScore: 7678,
    ludashiScore: 120000,
  },
  "nvidia-rtx-3060": {
    timeSpyGraphicsScore: 8780,
    ludashiScore: 180000,
  },
  "nvidia-rtx-4060": {
    timeSpyGraphicsScore: 10570,
    ludashiScore: 240000,
  },
  "nvidia-rtx-5060": {
    timeSpyGraphicsScore: 13500,
    ludashiScore: 300000,
  },
  "nvidia-gtx-1070": {
    timeSpyGraphicsScore: 6048,
    ludashiScore: 85000,
  },
  "nvidia-gtx-1080": {
    timeSpyGraphicsScore: 7398,
    ludashiScore: 110000,
  },
  "nvidia-gtx-1080-ti": {
    timeSpyGraphicsScore: 9896,
    ludashiScore: 150000,
  },
  "nvidia-rtx-2070": {
    timeSpyGraphicsScore: 9457,
    ludashiScore: 140000,
  },
  "nvidia-rtx-2070-super": {
    timeSpyGraphicsScore: 10253,
    ludashiScore: 155000,
  },
  "nvidia-rtx-3070": {
    timeSpyGraphicsScore: 13751,
    ludashiScore: 320000,
  },
  "nvidia-rtx-3070-ti": {
    timeSpyGraphicsScore: 15159,
    ludashiScore: 380000,
  },
  "nvidia-rtx-4070": {
    timeSpyGraphicsScore: 17793,
    ludashiScore: 550000,
  },
  "nvidia-rtx-4070-ti": {
    timeSpyGraphicsScore: 22518,
    ludashiScore: 720000,
  },
  "nvidia-rtx-5070": {
    timeSpyGraphicsScore: 22327,
    ludashiScore: 800000,
  },
  "nvidia-rtx-5070-ti": {
    timeSpyGraphicsScore: 27186,
    ludashiScore: 850000,
  },
  "nvidia-rtx-2080": {
    timeSpyGraphicsScore: 10893,
    ludashiScore: 160000,
  },
  "nvidia-rtx-2080-super": {
    timeSpyGraphicsScore: 11469,
    ludashiScore: 175000,
  },
  "nvidia-rtx-2080-ti": {
    timeSpyGraphicsScore: 15045,
    ludashiScore: 273935,
  },
  "nvidia-rtx-3080": {
    timeSpyGraphicsScore: 18141,
    ludashiScore: 480000,
  },
  "nvidia-rtx-3080-ti": {
    timeSpyGraphicsScore: 19834,
    ludashiScore: 580000,
  },
  "nvidia-rtx-4080": {
    timeSpyGraphicsScore: 28754,
    ludashiScore: 950000,
  },
  "nvidia-rtx-4080-super": {
    timeSpyGraphicsScore: 28353,
    ludashiScore: 980000,
  },
  "nvidia-rtx-5080": {
    timeSpyGraphicsScore: 32108,
    ludashiScore: 1100000,
  },
  "nvidia-rtx-3090": {
    timeSpyGraphicsScore: 20474,
    ludashiScore: 631847,
  },
  "nvidia-rtx-3090-ti": {
    timeSpyGraphicsScore: 21825,
    ludashiScore: 738691,
  },
  "nvidia-rtx-4090": {
    timeSpyGraphicsScore: 36924,
    ludashiScore: 1286643,
  },
  "nvidia-rtx-5090": {
    timeSpyGraphicsScore: 48169,
    ludashiScore: 1952795,
  },
  "nvidia-gtx-1660-ti": {
    timeSpyGraphicsScore: 6425,
    ludashiScore: 95000,
  },
  "nvidia-gtx-1660-super": {
    timeSpyGraphicsScore: 6149,
    ludashiScore: 90000,
  },
  "nvidia-rtx-4060-ti": {
    timeSpyGraphicsScore: 13436,
    ludashiScore: 250000,
  },
  "nvidia-rtx-3060-ti": {
    timeSpyGraphicsScore: 12595,
    ludashiScore: 220000,
  },
  "nvidia-rtx-4070-super": {
    timeSpyGraphicsScore: 21031,
    ludashiScore: 650000,
  },
  "nvidia-rtx-4070-ti-super": {
    timeSpyGraphicsScore: 23821,
    ludashiScore: 750000,
  },

  // AMD Gaming GPUs
  "amd-r9-fury-x": {
    timeSpyGraphicsScore: 6500,
    ludashiScore: 110000,
  },
  "amd-rx-460": {
    timeSpyGraphicsScore: 2000,
    ludashiScore: 50000,
  },
  "amd-rx-470": {
    timeSpyGraphicsScore: 4500,
    ludashiScore: 95000,
  },
  "amd-rx-480": {
    timeSpyGraphicsScore: 5200,
    ludashiScore: 105000,
  },
  "amd-rx-560": {
    timeSpyGraphicsScore: 2200,
    ludashiScore: 55000,
  },
  "amd-rx-570": {
    timeSpyGraphicsScore: 4600,
    ludashiScore: 98000,
  },
  "amd-rx-580": {
    timeSpyGraphicsScore: 5300,
    ludashiScore: 108000,
  },
  "amd-rx-vega-56": {
    timeSpyGraphicsScore: 6302,
    ludashiScore: 100000,
  },
  "amd-rx-vega-64": {
    timeSpyGraphicsScore: 7349,
    ludashiScore: 120000,
  },
  "amd-rx-5500-xt": {
    timeSpyGraphicsScore: 5000,
    ludashiScore: 90000,
  },
  "amd-rx-5600-xt": {
    timeSpyGraphicsScore: 7531,
    ludashiScore: 140000,
  },
  "amd-rx-5700-xt": {
    timeSpyGraphicsScore: 9544,
    ludashiScore: 180000,
  },
  "amd-rx-5070": {
    timeSpyGraphicsScore: 8900,
    ludashiScore: 160000,
  },
  "amd-rx-6500-xt": {
    timeSpyGraphicsScore: 8500,
    ludashiScore: 150000,
  },
  "amd-rx-6600": {
    timeSpyGraphicsScore: 8287,
    ludashiScore: 155000,
  },
  "amd-rx-6600-xt": {
    timeSpyGraphicsScore: 9553,
    ludashiScore: 200000,
  },
  "amd-rx-6700-xt": {
    timeSpyGraphicsScore: 12834,
    ludashiScore: 280000,
  },
  "amd-rx-6800": {
    timeSpyGraphicsScore: 16140,
    ludashiScore: 420000,
  },
  "amd-rx-6800-xt": {
    timeSpyGraphicsScore: 19445,
    ludashiScore: 520000,
  },
  "amd-rx-6900-xt": {
    timeSpyGraphicsScore: 20974,
    ludashiScore: 580000,
  },
  "amd-rx-7600": {
    timeSpyGraphicsScore: 10828,
    ludashiScore: 210000,
  },
  "amd-rx-7700-xt": {
    timeSpyGraphicsScore: 16551,
    ludashiScore: 420000,
  },
  "amd-rx-7800-xt": {
    timeSpyGraphicsScore: 19419,
    ludashiScore: 620000,
  },
  "amd-rx-7900-xt": {
    timeSpyGraphicsScore: 25256,
    ludashiScore: 850000,
  },
  "amd-rx-7900-xtx": {
    timeSpyGraphicsScore: 29819,
    ludashiScore: 950000,
  },
  "amd-rx-8600": {
    timeSpyGraphicsScore: 12000,
    ludashiScore: 280000,
  },
  "amd-rx-9050-xt": {
    timeSpyGraphicsScore: 16000,
    ludashiScore: 420000,
  },
  "amd-rx-9060-xt": {
    timeSpyGraphicsScore: 20000,
    ludashiScore: 650000,
  },
  "amd-rx-9070-xt": {
    timeSpyGraphicsScore: 28000,
    ludashiScore: 880000,
  },
  "amd-rx-9080-xt": {
    timeSpyGraphicsScore: 35000,
    ludashiScore: 1100000,
  },

  // Intel Arc GPUs
  "intel-arc-a310": {
    timeSpyGraphicsScore: 3500,
    ludashiScore: 80000,
  },
  "intel-arc-a380": {
    timeSpyGraphicsScore: 5000,
    ludashiScore: 120000,
  },
  "intel-arc-a750": {
    timeSpyGraphicsScore: 12147,
    ludashiScore: 220000,
  },
  "intel-arc-a770": {
    timeSpyGraphicsScore: 13437,
    ludashiScore: 280000,
  },
  "intel-arc-b580": {
    timeSpyGraphicsScore: 14500,
    ludashiScore: 350000,
  },
  "intel-arc-b770": {
    timeSpyGraphicsScore: 18000,
    ludashiScore: 480000,
  },
};

export function getBenchmarkScores(gpuId: string) {
  return benchmarkScores[gpuId] || {};
}
