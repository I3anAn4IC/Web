const graphics = [
    {
        number: "1",
        name: "GeForce RTX 5090 D",
        type: "Desktop",
        performance: "Большая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "575"
    },
    {
        number: "2",
        name: "RTX PRO 6000 Blackwell Server",
        type: "Server",
        performance: "Большая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "600"
    },
    {
        number: "3",
        name: "GeForce RTX 5090",
        type: "Desktop",
        performance: "Большая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "575"
    },
    {
        number: "4",
        name: "GeForce RTX 4090",
        type: "Desktop",
        performance: "Большая",
        architecture: "Ada Lovelace",
        year: "2022",
        TDP: "450"
    },
    {
        number: "5",
        name: "GeForce RTX 5080",
        type: "Desktop",
        performance: "Большая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "360"
    },
    {
        number: "6",
        name: "RTX PRO 4500 Blackwell",
        type: "Server",
        performance: "Большая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "200"
    },
    {
        number: "7",
        name: "GeForce RTX 4080",
        type: "Desktop",
        performance: "Большая",
        architecture: "Ada Lovelace",
        year: "2022",
        TDP: "320"
    },
    {
        number: "8",
        name: "GeForce RTX 4080 SUPER",
        type: "Desktop",
        performance: "Большая",
        architecture: "Ada Lovelace",
        year: "2024",
        TDP: "320"
    },
    {
        number: "9",
        name: "GeForce RTX 5070 Ti",
        type: "Desktop",
        performance: "Средняя",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "300"
    },
    {
        number: "10",
        name: "GeForce RTX 4070 Ti SUPER",
        type: "Desktop",
        performance: "Средняя",
        architecture: "Ada Lovelace",
        year: "2024",
        TDP: "285"
    },
    {
        number: "11",
        name: "GeForce RTX 4070 Ti",
        type: "Desktop",
        performance: "Средняя",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "285"
    },
    {
        number: "12",
        name: "RTX PRO 4000 Blackwell",
        type: "Server",
        performance: "Средняя",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "140"
    },
    {
        number: "13",
        name: "Radeon RX 7900 XTX",
        type: "Desktop",
        performance: "Большая",
        architecture: "RDNA 3.0",
        year: "2022",
        TDP: "355"
    },
    {
        number: "14",
        name: "RTX PRO 5000 Blackwell",
        type: "Server",
        performance: "Большая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "300"
    },
    {
        number: "15",
        name: "GeForce RTX 4090 D",
        type: "Desktop",
        performance: "Большая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "425"
    },
    {
        number: "16",
        name: "RTX PRO 4000 Blackwell SFF",
        type: "Server",
        performance: "Малая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "70"
    },
    {
        number: "17",
        name: "GeForce RTX 4070 SUPER",
        type: "Desktop",
        performance: "Средняя",
        architecture: "Ada Lovelace",
        year: "2024",
        TDP: "220"
    },
    {
        number: "18",
        name: "RTX 5000 Ada Generation",
        type: "Server",
        performance: "Средняя",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "250"
    },
    {
        number: "19",
        name: "GeForce RTX 3090 Ti",
        type: "Desktop",
        performance: "Большая",
        architecture: "Ampere",
        year: "2022",
        TDP: "450"
    },
    {
        number: "20",
        name: "GeForce RTX 5090 Mobile",
        type: "Mobile",
        performance: "Средняя",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "95"
    },
    {
        number: "21",
        name: "Radeon RX 7900 XT",
        type: "Desktop",
        performance: "Большая",
        architecture: "RDNA 3.0",
        year: "2022",
        TDP: "300"
    },
    {
        number: "22",
        name: "GeForce RTX 5070",
        type: "Desktop",
        performance: "Средняя",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "250"
    },
    {
        number: "23",
        name: "Radeon AI PRO R9700",
        type: "Server",
        performance: "Большая",
        architecture: "RDNA 4.0",
        year: "2025",
        TDP: "300"
    },
    {
        number: "24",
        name: "RTX 6000 Ada Generation",
        type: "Server",
        performance: "Большая",
        architecture: "Ada Lovelace",
        year: "2022",
        TDP: "300"
    },
    {
        number: "25",
        name: "Radeon PRO W7900",
        type: "Server",
        performance: "Большая",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "295"
    },
    {
        number: "26",
        name: "GeForce RTX 5090 D V2",
        type: "Desktop",
        performance: "Большая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "575"
    },
    {
        number: "27",
        name: "Radeon RX 6950 XT",
        type: "Desktop",
        performance: "Большая",
        architecture: "RDNA 2.0",
        year: "2022",
        TDP: "335"
    },
    {
        number: "28",
        name: "RTX 4500 Ada Generation",
        type: "Server",
        performance: "Средняя",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "210"
    },
    {
        number: "29",
        name: "Radeon RX 7900 GRE",
        type: "Desktop",
        performance: "Большая",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "260"
    },
    {
        number: "30",
        name: "Radeon PRO W7800",
        type: "Server",
        performance: "Средняя",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "260"
    },
    {
        number: "31",
        name: "GeForce RTX 4070",
        type: "Desktop",
        performance: "Средняя",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "200"
    },
    {
        number: "32",
        name: "RTX PRO 3000 Blackwell",
        type: "Server",
        performance: "Малая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "65"
    },
    {
        number: "33",
        name: "Radeon RX 7800 XT",
        type: "Desktop",
        performance: "Средняя",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "260"
    },
    {
        number: "34",
        name: "GeForce RTX 5060 Ti",
        type: "Desktop",
        performance: "Средняя",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "180"
    },
    {
        number: "35",
        name: "RTX 3000 Ada Generation",
        type: "Server",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "150"
    },
    {
        number: "36",
        name: "GeForce RTX 4060 Ti",
        type: "Desktop",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "160"
    },
    {
        number: "37",
        name: "Radeon RX 7700 XT",
        type: "Desktop",
        performance: "Средняя",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "240"
    },
    {
        number: "38",
        name: "GeForce RTX 5060",
        type: "Desktop",
        performance: "Малая",
        architecture: "Blackwell 2.0",
        year: "2025",
        TDP: "150"
    },
    {
        number: "39",
        name: "RTX A2000 Ada Generation",
        type: "Server",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2022",
        TDP: "70"
    },
    {
        number: "40",
        name: "GeForce RTX 4060",
        type: "Desktop",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "115"
    },
    {
        number: "41",
        name: "Radeon RX 7600",
        type: "Desktop",
        performance: "Малая",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "165"
    },
    {
        number: "42",
        name: "GeForce RTX 4050",
        type: "Desktop",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "90"
    },
    {
        number: "43",
        name: "RTX A1000 Ada Generation",
        type: "Server",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "50"
    },
    {
        number: "44",
        name: "GeForce RTX 3050",
        type: "Desktop",
        performance: "Малая",
        architecture: "Ampere",
        year: "2022",
        TDP: "130"
    },
    {
        number: "45",
        name: "Radeon RX 7600M XT",
        type: "Mobile",
        performance: "Малая",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "100"
    },
    {
        number: "46",
        name: "GeForce RTX 4050 Mobile",
        type: "Mobile",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "45"
    },
    {
        number: "47",
        name: "Radeon RX 7600M",
        type: "Mobile",
        performance: "Малая",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "80"
    },
    {
        number: "48",
        name: "GeForce RTX 4040 Mobile",
        type: "Mobile",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "35"
    },
    {
        number: "49",
        name: "Radeon RX 7500M",
        type: "Mobile",
        performance: "Малая",
        architecture: "RDNA 3.0",
        year: "2023",
        TDP: "60"
    },
    {
        number: "50",
        name: "GeForce RTX 4030 Mobile",
        type: "Mobile",
        performance: "Малая",
        architecture: "Ada Lovelace",
        year: "2023",
        TDP: "25"
    }
];
