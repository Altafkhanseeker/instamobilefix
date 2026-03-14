import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import { Search, Tag, Wrench } from "lucide-react";
import { useState } from "react";

interface PartPrice {
  part: string;
  mrp: number;
}

interface ModelData {
  model: string;
  parts: PartPrice[];
}

interface BrandData {
  id: string;
  name: string;
  emoji: string;
  series: { series: string; models: ModelData[] }[];
}

const OUR_DISCOUNT = 0.3;
const ourPrice = (mrp: number) => Math.round(mrp * (1 - OUR_DISCOUNT));

const BRANDS: BrandData[] = [
  {
    id: "apple",
    name: "Apple",
    emoji: "🍎",
    series: [
      {
        series: "iPhone 6 Series",
        models: [
          {
            model: "iPhone 6",
            parts: [
              { part: "Screen Replacement", mrp: 2600 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 850 },
              { part: "Back Glass", mrp: 700 },
              { part: "Speaker", mrp: 600 },
            ],
          },
          {
            model: "iPhone 6s",
            parts: [
              { part: "Screen Replacement", mrp: 2600 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 850 },
              { part: "Back Glass", mrp: 700 },
              { part: "Speaker", mrp: 600 },
            ],
          },
        ],
      },
      {
        series: "iPhone 7 Series",
        models: [
          {
            model: "iPhone 7",
            parts: [
              { part: "Screen Replacement", mrp: 3200 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 1000 },
              { part: "Back Glass", mrp: 900 },
              { part: "Speaker", mrp: 700 },
            ],
          },
          {
            model: "iPhone 7 Plus",
            parts: [
              { part: "Screen Replacement", mrp: 4000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 1000 },
              { part: "Back Glass", mrp: 900 },
              { part: "Speaker", mrp: 700 },
            ],
          },
        ],
      },
      {
        series: "iPhone 8 Series",
        models: [
          {
            model: "iPhone 8",
            parts: [
              { part: "Screen Replacement", mrp: 3800 },
              { part: "Battery Replacement", mrp: 1400 },
              { part: "Charging Port", mrp: 1000 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 700 },
            ],
          },
          {
            model: "iPhone 8 Plus",
            parts: [
              { part: "Screen Replacement", mrp: 4800 },
              { part: "Battery Replacement", mrp: 1400 },
              { part: "Charging Port", mrp: 1000 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 700 },
            ],
          },
        ],
      },
      {
        series: "iPhone X Series",
        models: [
          {
            model: "iPhone X",
            parts: [
              { part: "Screen Replacement", mrp: 6500 },
              { part: "Battery Replacement", mrp: 1700 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 1500 },
              { part: "Speaker", mrp: 900 },
            ],
          },
          {
            model: "iPhone XS",
            parts: [
              { part: "Screen Replacement", mrp: 8000 },
              { part: "Battery Replacement", mrp: 1700 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 1500 },
              { part: "Speaker", mrp: 900 },
            ],
          },
          {
            model: "iPhone XR",
            parts: [
              { part: "Screen Replacement", mrp: 5500 },
              { part: "Battery Replacement", mrp: 1700 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 1500 },
              { part: "Speaker", mrp: 900 },
            ],
          },
        ],
      },
      {
        series: "iPhone 11 Series",
        models: [
          {
            model: "iPhone 11",
            parts: [
              { part: "Screen Replacement", mrp: 7800 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1400 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1100 },
            ],
          },
          {
            model: "iPhone 11 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 11000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1400 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1100 },
            ],
          },
        ],
      },
      {
        series: "iPhone 12 Series",
        models: [
          {
            model: "iPhone 12",
            parts: [
              { part: "Screen Replacement", mrp: 10000 },
              { part: "Battery Replacement", mrp: 2200 },
              { part: "Charging Port", mrp: 1600 },
              { part: "Back Glass", mrp: 2500 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "iPhone 12 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 14000 },
              { part: "Battery Replacement", mrp: 2200 },
              { part: "Charging Port", mrp: 1600 },
              { part: "Back Glass", mrp: 2500 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
        ],
      },
      {
        series: "iPhone 13 Series",
        models: [
          {
            model: "iPhone 13",
            parts: [
              { part: "Screen Replacement", mrp: 13000 },
              { part: "Battery Replacement", mrp: 2500 },
              { part: "Charging Port", mrp: 1700 },
              { part: "Back Glass", mrp: 3000 },
              { part: "Speaker", mrp: 1300 },
            ],
          },
          {
            model: "iPhone 13 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 18000 },
              { part: "Battery Replacement", mrp: 2500 },
              { part: "Charging Port", mrp: 1700 },
              { part: "Back Glass", mrp: 3000 },
              { part: "Speaker", mrp: 1300 },
            ],
          },
        ],
      },
      {
        series: "iPhone 14 Series",
        models: [
          {
            model: "iPhone 14",
            parts: [
              { part: "Screen Replacement", mrp: 17000 },
              { part: "Battery Replacement", mrp: 3000 },
              { part: "Charging Port", mrp: 2000 },
              { part: "Back Glass", mrp: 3500 },
              { part: "Speaker", mrp: 1500 },
            ],
          },
          {
            model: "iPhone 14 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 24000 },
              { part: "Battery Replacement", mrp: 3000 },
              { part: "Charging Port", mrp: 2000 },
              { part: "Back Glass", mrp: 3500 },
              { part: "Speaker", mrp: 1500 },
            ],
          },
        ],
      },
      {
        series: "iPhone 15 Series",
        models: [
          {
            model: "iPhone 15",
            parts: [
              { part: "Screen Replacement", mrp: 21000 },
              { part: "Battery Replacement", mrp: 3500 },
              { part: "Charging Port", mrp: 2200 },
              { part: "Back Glass", mrp: 4000 },
              { part: "Speaker", mrp: 1700 },
            ],
          },
          {
            model: "iPhone 15 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 30000 },
              { part: "Battery Replacement", mrp: 3500 },
              { part: "Charging Port", mrp: 2200 },
              { part: "Back Glass", mrp: 4000 },
              { part: "Speaker", mrp: 1700 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "samsung",
    name: "Samsung",
    emoji: "🔵",
    series: [
      {
        series: "Galaxy A Series",
        models: [
          {
            model: "Galaxy A12",
            parts: [
              { part: "Screen Replacement", mrp: 2800 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 700 },
              { part: "Back Panel", mrp: 500 },
              { part: "Speaker", mrp: 600 },
            ],
          },
          {
            model: "Galaxy A22",
            parts: [
              { part: "Screen Replacement", mrp: 3200 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 700 },
              { part: "Back Panel", mrp: 500 },
              { part: "Speaker", mrp: 600 },
            ],
          },
          {
            model: "Galaxy A32",
            parts: [
              { part: "Screen Replacement", mrp: 3800 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 700 },
              { part: "Back Panel", mrp: 500 },
              { part: "Speaker", mrp: 600 },
            ],
          },
          {
            model: "Galaxy A52",
            parts: [
              { part: "Screen Replacement", mrp: 4500 },
              { part: "Battery Replacement", mrp: 1200 },
              { part: "Charging Port", mrp: 800 },
              { part: "Back Panel", mrp: 700 },
              { part: "Speaker", mrp: 750 },
            ],
          },
          {
            model: "Galaxy A53",
            parts: [
              { part: "Screen Replacement", mrp: 5000 },
              { part: "Battery Replacement", mrp: 1200 },
              { part: "Charging Port", mrp: 800 },
              { part: "Back Panel", mrp: 700 },
              { part: "Speaker", mrp: 750 },
            ],
          },
          {
            model: "Galaxy A54",
            parts: [
              { part: "Screen Replacement", mrp: 5500 },
              { part: "Battery Replacement", mrp: 1200 },
              { part: "Charging Port", mrp: 800 },
              { part: "Back Panel", mrp: 700 },
              { part: "Speaker", mrp: 750 },
            ],
          },
        ],
      },
      {
        series: "Galaxy M Series",
        models: [
          {
            model: "Galaxy M14",
            parts: [
              { part: "Screen Replacement", mrp: 3200 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 750 },
              { part: "Back Panel", mrp: 600 },
              { part: "Speaker", mrp: 700 },
            ],
          },
          {
            model: "Galaxy M34",
            parts: [
              { part: "Screen Replacement", mrp: 4200 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 750 },
              { part: "Back Panel", mrp: 600 },
              { part: "Speaker", mrp: 700 },
            ],
          },
          {
            model: "Galaxy M54",
            parts: [
              { part: "Screen Replacement", mrp: 5200 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 750 },
              { part: "Back Panel", mrp: 600 },
              { part: "Speaker", mrp: 700 },
            ],
          },
        ],
      },
      {
        series: "Galaxy F Series",
        models: [
          {
            model: "Galaxy F14",
            parts: [
              { part: "Screen Replacement", mrp: 3000 },
              { part: "Battery Replacement", mrp: 1050 },
              { part: "Charging Port", mrp: 720 },
              { part: "Back Panel", mrp: 580 },
              { part: "Speaker", mrp: 680 },
            ],
          },
          {
            model: "Galaxy F34",
            parts: [
              { part: "Screen Replacement", mrp: 4000 },
              { part: "Battery Replacement", mrp: 1050 },
              { part: "Charging Port", mrp: 720 },
              { part: "Back Panel", mrp: 580 },
              { part: "Speaker", mrp: 680 },
            ],
          },
          {
            model: "Galaxy F54",
            parts: [
              { part: "Screen Replacement", mrp: 5000 },
              { part: "Battery Replacement", mrp: 1050 },
              { part: "Charging Port", mrp: 720 },
              { part: "Back Panel", mrp: 580 },
              { part: "Speaker", mrp: 680 },
            ],
          },
        ],
      },
      {
        series: "Galaxy S Series",
        models: [
          {
            model: "Galaxy S21",
            parts: [
              { part: "Screen Replacement", mrp: 12000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1500 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "Galaxy S22",
            parts: [
              { part: "Screen Replacement", mrp: 16000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1500 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "Galaxy S23",
            parts: [
              { part: "Screen Replacement", mrp: 20000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1500 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "Galaxy S21 Ultra",
            parts: [
              { part: "Screen Replacement", mrp: 20000 },
              { part: "Battery Replacement", mrp: 2500 },
              { part: "Charging Port", mrp: 1800 },
              { part: "Back Glass", mrp: 3000 },
              { part: "Speaker", mrp: 1500 },
            ],
          },
          {
            model: "Galaxy S22 Ultra",
            parts: [
              { part: "Screen Replacement", mrp: 28000 },
              { part: "Battery Replacement", mrp: 2500 },
              { part: "Charging Port", mrp: 1800 },
              { part: "Back Glass", mrp: 3000 },
              { part: "Speaker", mrp: 1500 },
            ],
          },
          {
            model: "Galaxy S23 Ultra",
            parts: [
              { part: "Screen Replacement", mrp: 35000 },
              { part: "Battery Replacement", mrp: 2500 },
              { part: "Charging Port", mrp: 1800 },
              { part: "Back Glass", mrp: 3000 },
              { part: "Speaker", mrp: 1500 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "oppo",
    name: "Oppo",
    emoji: "🟢",
    series: [
      {
        series: "Oppo A Series",
        models: [
          {
            model: "Oppo A17",
            parts: [
              { part: "Screen Replacement", mrp: 1900 },
              { part: "Battery Replacement", mrp: 800 },
              { part: "Charging Port", mrp: 600 },
              { part: "Back Panel", mrp: 450 },
              { part: "Speaker", mrp: 500 },
            ],
          },
          {
            model: "Oppo A38",
            parts: [
              { part: "Screen Replacement", mrp: 2400 },
              { part: "Battery Replacement", mrp: 800 },
              { part: "Charging Port", mrp: 600 },
              { part: "Back Panel", mrp: 450 },
              { part: "Speaker", mrp: 500 },
            ],
          },
          {
            model: "Oppo A58",
            parts: [
              { part: "Screen Replacement", mrp: 2800 },
              { part: "Battery Replacement", mrp: 800 },
              { part: "Charging Port", mrp: 600 },
              { part: "Back Panel", mrp: 450 },
              { part: "Speaker", mrp: 500 },
            ],
          },
          {
            model: "Oppo A78",
            parts: [
              { part: "Screen Replacement", mrp: 3200 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 700 },
              { part: "Back Panel", mrp: 600 },
              { part: "Speaker", mrp: 600 },
            ],
          },
          {
            model: "Oppo A96",
            parts: [
              { part: "Screen Replacement", mrp: 3800 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 700 },
              { part: "Back Panel", mrp: 600 },
              { part: "Speaker", mrp: 600 },
            ],
          },
          {
            model: "Oppo A97",
            parts: [
              { part: "Screen Replacement", mrp: 4200 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 700 },
              { part: "Back Panel", mrp: 600 },
              { part: "Speaker", mrp: 600 },
            ],
          },
        ],
      },
      {
        series: "Oppo F Series",
        models: [
          {
            model: "Oppo F21 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 4000 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 750 },
              { part: "Back Panel", mrp: 700 },
              { part: "Speaker", mrp: 700 },
            ],
          },
          {
            model: "Oppo F23",
            parts: [
              { part: "Screen Replacement", mrp: 4800 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 750 },
              { part: "Back Panel", mrp: 700 },
              { part: "Speaker", mrp: 700 },
            ],
          },
          {
            model: "Oppo F25 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 5500 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 750 },
              { part: "Back Panel", mrp: 700 },
              { part: "Speaker", mrp: 700 },
            ],
          },
        ],
      },
      {
        series: "Oppo Reno Series",
        models: [
          {
            model: "Oppo Reno 8",
            parts: [
              { part: "Screen Replacement", mrp: 5500 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1000 },
              { part: "Speaker", mrp: 850 },
            ],
          },
          {
            model: "Oppo Reno 10",
            parts: [
              { part: "Screen Replacement", mrp: 7000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1000 },
              { part: "Speaker", mrp: 850 },
            ],
          },
          {
            model: "Oppo Reno 11",
            parts: [
              { part: "Screen Replacement", mrp: 8500 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1000 },
              { part: "Speaker", mrp: 850 },
            ],
          },
          {
            model: "Oppo Reno 8 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 8000 },
              { part: "Battery Replacement", mrp: 1600 },
              { part: "Charging Port", mrp: 1100 },
              { part: "Back Glass", mrp: 1500 },
              { part: "Speaker", mrp: 1000 },
            ],
          },
          {
            model: "Oppo Reno 10 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 10000 },
              { part: "Battery Replacement", mrp: 1600 },
              { part: "Charging Port", mrp: 1100 },
              { part: "Back Glass", mrp: 1500 },
              { part: "Speaker", mrp: 1000 },
            ],
          },
          {
            model: "Oppo Reno 11 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 12000 },
              { part: "Battery Replacement", mrp: 1600 },
              { part: "Charging Port", mrp: 1100 },
              { part: "Back Glass", mrp: 1500 },
              { part: "Speaker", mrp: 1000 },
            ],
          },
        ],
      },
      {
        series: "Oppo Find X Series",
        models: [
          {
            model: "Oppo Find X3",
            parts: [
              { part: "Screen Replacement", mrp: 10000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1500 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "Oppo Find X5",
            parts: [
              { part: "Screen Replacement", mrp: 14000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1500 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "Oppo Find X7",
            parts: [
              { part: "Screen Replacement", mrp: 18000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1500 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "vivo",
    name: "Vivo",
    emoji: "🔷",
    series: [
      {
        series: "Vivo Y Series",
        models: [
          {
            model: "Vivo Y16",
            parts: [
              { part: "Screen Replacement", mrp: 1700 },
              { part: "Battery Replacement", mrp: 750 },
              { part: "Charging Port", mrp: 550 },
              { part: "Back Panel", mrp: 420 },
              { part: "Speaker", mrp: 480 },
            ],
          },
          {
            model: "Vivo Y22",
            parts: [
              { part: "Screen Replacement", mrp: 2000 },
              { part: "Battery Replacement", mrp: 750 },
              { part: "Charging Port", mrp: 550 },
              { part: "Back Panel", mrp: 420 },
              { part: "Speaker", mrp: 480 },
            ],
          },
          {
            model: "Vivo Y27",
            parts: [
              { part: "Screen Replacement", mrp: 2400 },
              { part: "Battery Replacement", mrp: 750 },
              { part: "Charging Port", mrp: 550 },
              { part: "Back Panel", mrp: 420 },
              { part: "Speaker", mrp: 480 },
            ],
          },
          {
            model: "Vivo Y56",
            parts: [
              { part: "Screen Replacement", mrp: 2800 },
              { part: "Battery Replacement", mrp: 950 },
              { part: "Charging Port", mrp: 660 },
              { part: "Back Panel", mrp: 520 },
              { part: "Speaker", mrp: 580 },
            ],
          },
          {
            model: "Vivo Y72",
            parts: [
              { part: "Screen Replacement", mrp: 3200 },
              { part: "Battery Replacement", mrp: 950 },
              { part: "Charging Port", mrp: 660 },
              { part: "Back Panel", mrp: 520 },
              { part: "Speaker", mrp: 580 },
            ],
          },
          {
            model: "Vivo Y75",
            parts: [
              { part: "Screen Replacement", mrp: 3600 },
              { part: "Battery Replacement", mrp: 950 },
              { part: "Charging Port", mrp: 660 },
              { part: "Back Panel", mrp: 520 },
              { part: "Speaker", mrp: 580 },
            ],
          },
        ],
      },
      {
        series: "Vivo V Series",
        models: [
          {
            model: "Vivo V25",
            parts: [
              { part: "Screen Replacement", mrp: 4000 },
              { part: "Battery Replacement", mrp: 1200 },
              { part: "Charging Port", mrp: 800 },
              { part: "Back Glass", mrp: 900 },
              { part: "Speaker", mrp: 750 },
            ],
          },
          {
            model: "Vivo V27",
            parts: [
              { part: "Screen Replacement", mrp: 5000 },
              { part: "Battery Replacement", mrp: 1200 },
              { part: "Charging Port", mrp: 800 },
              { part: "Back Glass", mrp: 900 },
              { part: "Speaker", mrp: 750 },
            ],
          },
          {
            model: "Vivo V29",
            parts: [
              { part: "Screen Replacement", mrp: 6500 },
              { part: "Battery Replacement", mrp: 1200 },
              { part: "Charging Port", mrp: 800 },
              { part: "Back Glass", mrp: 900 },
              { part: "Speaker", mrp: 750 },
            ],
          },
          {
            model: "Vivo V25 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 6000 },
              { part: "Battery Replacement", mrp: 1500 },
              { part: "Charging Port", mrp: 1000 },
              { part: "Back Glass", mrp: 1300 },
              { part: "Speaker", mrp: 900 },
            ],
          },
          {
            model: "Vivo V27 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 7500 },
              { part: "Battery Replacement", mrp: 1500 },
              { part: "Charging Port", mrp: 1000 },
              { part: "Back Glass", mrp: 1300 },
              { part: "Speaker", mrp: 900 },
            ],
          },
          {
            model: "Vivo V29 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 9000 },
              { part: "Battery Replacement", mrp: 1500 },
              { part: "Charging Port", mrp: 1000 },
              { part: "Back Glass", mrp: 1300 },
              { part: "Speaker", mrp: 900 },
            ],
          },
        ],
      },
      {
        series: "Vivo X Series",
        models: [
          {
            model: "Vivo X70",
            parts: [
              { part: "Screen Replacement", mrp: 8000 },
              { part: "Battery Replacement", mrp: 1800 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 1800 },
              { part: "Speaker", mrp: 1100 },
            ],
          },
          {
            model: "Vivo X80",
            parts: [
              { part: "Screen Replacement", mrp: 12000 },
              { part: "Battery Replacement", mrp: 1800 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 1800 },
              { part: "Speaker", mrp: 1100 },
            ],
          },
          {
            model: "Vivo X90",
            parts: [
              { part: "Screen Replacement", mrp: 16000 },
              { part: "Battery Replacement", mrp: 1800 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 1800 },
              { part: "Speaker", mrp: 1100 },
            ],
          },
          {
            model: "Vivo X80 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 16000 },
              { part: "Battery Replacement", mrp: 2200 },
              { part: "Charging Port", mrp: 1600 },
              { part: "Back Glass", mrp: 2500 },
              { part: "Speaker", mrp: 1400 },
            ],
          },
          {
            model: "Vivo X90 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 22000 },
              { part: "Battery Replacement", mrp: 2200 },
              { part: "Charging Port", mrp: 1600 },
              { part: "Back Glass", mrp: 2500 },
              { part: "Speaker", mrp: 1400 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "realme",
    name: "Realme",
    emoji: "🟡",
    series: [
      {
        series: "Realme C Series",
        models: [
          {
            model: "Realme C30",
            parts: [
              { part: "Screen Replacement", mrp: 1500 },
              { part: "Battery Replacement", mrp: 700 },
              { part: "Charging Port", mrp: 500 },
              { part: "Back Panel", mrp: 380 },
              { part: "Speaker", mrp: 450 },
            ],
          },
          {
            model: "Realme C33",
            parts: [
              { part: "Screen Replacement", mrp: 1700 },
              { part: "Battery Replacement", mrp: 700 },
              { part: "Charging Port", mrp: 500 },
              { part: "Back Panel", mrp: 380 },
              { part: "Speaker", mrp: 450 },
            ],
          },
          {
            model: "Realme C55",
            parts: [
              { part: "Screen Replacement", mrp: 2000 },
              { part: "Battery Replacement", mrp: 700 },
              { part: "Charging Port", mrp: 500 },
              { part: "Back Panel", mrp: 380 },
              { part: "Speaker", mrp: 450 },
            ],
          },
        ],
      },
      {
        series: "Realme Narzo Series",
        models: [
          {
            model: "Realme Narzo 50",
            parts: [
              { part: "Screen Replacement", mrp: 2200 },
              { part: "Battery Replacement", mrp: 900 },
              { part: "Charging Port", mrp: 620 },
              { part: "Back Panel", mrp: 480 },
              { part: "Speaker", mrp: 550 },
            ],
          },
          {
            model: "Realme Narzo 60",
            parts: [
              { part: "Screen Replacement", mrp: 2800 },
              { part: "Battery Replacement", mrp: 900 },
              { part: "Charging Port", mrp: 620 },
              { part: "Back Panel", mrp: 480 },
              { part: "Speaker", mrp: 550 },
            ],
          },
          {
            model: "Realme Narzo 70",
            parts: [
              { part: "Screen Replacement", mrp: 3400 },
              { part: "Battery Replacement", mrp: 900 },
              { part: "Charging Port", mrp: 620 },
              { part: "Back Panel", mrp: 480 },
              { part: "Speaker", mrp: 550 },
            ],
          },
        ],
      },
      {
        series: "Realme Number Series",
        models: [
          {
            model: "Realme 10",
            parts: [
              { part: "Screen Replacement", mrp: 2800 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 680 },
              { part: "Back Panel", mrp: 530 },
              { part: "Speaker", mrp: 600 },
            ],
          },
          {
            model: "Realme 11",
            parts: [
              { part: "Screen Replacement", mrp: 3500 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 680 },
              { part: "Back Panel", mrp: 530 },
              { part: "Speaker", mrp: 600 },
            ],
          },
          {
            model: "Realme 12",
            parts: [
              { part: "Screen Replacement", mrp: 4200 },
              { part: "Battery Replacement", mrp: 1000 },
              { part: "Charging Port", mrp: 680 },
              { part: "Back Panel", mrp: 530 },
              { part: "Speaker", mrp: 600 },
            ],
          },
        ],
      },
      {
        series: "Realme GT Series",
        models: [
          {
            model: "Realme GT Neo 3",
            parts: [
              { part: "Screen Replacement", mrp: 5000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 800 },
            ],
          },
          {
            model: "Realme GT Neo 5",
            parts: [
              { part: "Screen Replacement", mrp: 7000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 800 },
            ],
          },
          {
            model: "Realme GT 5",
            parts: [
              { part: "Screen Replacement", mrp: 9000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 800 },
            ],
          },
          {
            model: "Realme GT 3",
            parts: [
              { part: "Screen Replacement", mrp: 8000 },
              { part: "Battery Replacement", mrp: 1700 },
              { part: "Charging Port", mrp: 1200 },
              { part: "Back Glass", mrp: 1600 },
              { part: "Speaker", mrp: 1000 },
            ],
          },
          {
            model: "Realme GT 5 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 12000 },
              { part: "Battery Replacement", mrp: 1700 },
              { part: "Charging Port", mrp: 1200 },
              { part: "Back Glass", mrp: 1600 },
              { part: "Speaker", mrp: 1000 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "xiaomi",
    name: "Xiaomi/Redmi",
    emoji: "🟠",
    series: [
      {
        series: "Redmi Budget Series",
        models: [
          {
            model: "Redmi 12",
            parts: [
              { part: "Screen Replacement", mrp: 1800 },
              { part: "Battery Replacement", mrp: 700 },
              { part: "Charging Port", mrp: 500 },
              { part: "Back Panel", mrp: 380 },
              { part: "Speaker", mrp: 450 },
            ],
          },
          {
            model: "Redmi 12C",
            parts: [
              { part: "Screen Replacement", mrp: 1600 },
              { part: "Battery Replacement", mrp: 700 },
              { part: "Charging Port", mrp: 500 },
              { part: "Back Panel", mrp: 380 },
              { part: "Speaker", mrp: 450 },
            ],
          },
          {
            model: "Redmi A3",
            parts: [
              { part: "Screen Replacement", mrp: 1400 },
              { part: "Battery Replacement", mrp: 700 },
              { part: "Charging Port", mrp: 500 },
              { part: "Back Panel", mrp: 380 },
              { part: "Speaker", mrp: 450 },
            ],
          },
        ],
      },
      {
        series: "Redmi Note Series",
        models: [
          {
            model: "Redmi Note 12",
            parts: [
              { part: "Screen Replacement", mrp: 2500 },
              { part: "Battery Replacement", mrp: 950 },
              { part: "Charging Port", mrp: 650 },
              { part: "Back Panel", mrp: 500 },
              { part: "Speaker", mrp: 580 },
            ],
          },
          {
            model: "Redmi Note 13",
            parts: [
              { part: "Screen Replacement", mrp: 3000 },
              { part: "Battery Replacement", mrp: 950 },
              { part: "Charging Port", mrp: 650 },
              { part: "Back Panel", mrp: 500 },
              { part: "Speaker", mrp: 580 },
            ],
          },
          {
            model: "Redmi Note 13 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 4500 },
              { part: "Battery Replacement", mrp: 950 },
              { part: "Charging Port", mrp: 650 },
              { part: "Back Panel", mrp: 500 },
              { part: "Speaker", mrp: 580 },
            ],
          },
        ],
      },
      {
        series: "POCO Series",
        models: [
          {
            model: "POCO M5",
            parts: [
              { part: "Screen Replacement", mrp: 2200 },
              { part: "Battery Replacement", mrp: 900 },
              { part: "Charging Port", mrp: 640 },
              { part: "Back Panel", mrp: 490 },
              { part: "Speaker", mrp: 570 },
            ],
          },
          {
            model: "POCO M6 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 3200 },
              { part: "Battery Replacement", mrp: 900 },
              { part: "Charging Port", mrp: 640 },
              { part: "Back Panel", mrp: 490 },
              { part: "Speaker", mrp: 570 },
            ],
          },
          {
            model: "POCO X6",
            parts: [
              { part: "Screen Replacement", mrp: 5000 },
              { part: "Battery Replacement", mrp: 900 },
              { part: "Charging Port", mrp: 640 },
              { part: "Back Panel", mrp: 490 },
              { part: "Speaker", mrp: 570 },
            ],
          },
          {
            model: "POCO X6 Pro",
            parts: [
              { part: "Screen Replacement", mrp: 5500 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 800 },
            ],
          },
          {
            model: "POCO F5",
            parts: [
              { part: "Screen Replacement", mrp: 7000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 800 },
            ],
          },
          {
            model: "POCO F6",
            parts: [
              { part: "Screen Replacement", mrp: 8000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 800 },
            ],
          },
        ],
      },
      {
        series: "Xiaomi Flagship Series",
        models: [
          {
            model: "Xiaomi 12",
            parts: [
              { part: "Screen Replacement", mrp: 9000 },
              { part: "Battery Replacement", mrp: 1800 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "Xiaomi 13",
            parts: [
              { part: "Screen Replacement", mrp: 13000 },
              { part: "Battery Replacement", mrp: 1800 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "Xiaomi 14",
            parts: [
              { part: "Screen Replacement", mrp: 18000 },
              { part: "Battery Replacement", mrp: 1800 },
              { part: "Charging Port", mrp: 1300 },
              { part: "Back Glass", mrp: 2000 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "oneplus",
    name: "OnePlus",
    emoji: "🔴",
    series: [
      {
        series: "OnePlus Nord Series",
        models: [
          {
            model: "OnePlus Nord CE 3",
            parts: [
              { part: "Screen Replacement", mrp: 4500 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 780 },
              { part: "Back Glass", mrp: 900 },
              { part: "Speaker", mrp: 750 },
            ],
          },
          {
            model: "OnePlus Nord CE 4",
            parts: [
              { part: "Screen Replacement", mrp: 5000 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 780 },
              { part: "Back Glass", mrp: 900 },
              { part: "Speaker", mrp: 750 },
            ],
          },
          {
            model: "OnePlus Nord 3",
            parts: [
              { part: "Screen Replacement", mrp: 6500 },
              { part: "Battery Replacement", mrp: 1100 },
              { part: "Charging Port", mrp: 780 },
              { part: "Back Glass", mrp: 900 },
              { part: "Speaker", mrp: 750 },
            ],
          },
          {
            model: "OnePlus Nord 4",
            parts: [
              { part: "Screen Replacement", mrp: 7000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 850 },
            ],
          },
          {
            model: "OnePlus Nord CE 4 Lite",
            parts: [
              { part: "Screen Replacement", mrp: 4000 },
              { part: "Battery Replacement", mrp: 1300 },
              { part: "Charging Port", mrp: 900 },
              { part: "Back Glass", mrp: 1100 },
              { part: "Speaker", mrp: 850 },
            ],
          },
        ],
      },
      {
        series: "OnePlus Flagship Series",
        models: [
          {
            model: "OnePlus 11",
            parts: [
              { part: "Screen Replacement", mrp: 12000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1400 },
              { part: "Back Glass", mrp: 1800 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "OnePlus 11R",
            parts: [
              { part: "Screen Replacement", mrp: 8000 },
              { part: "Battery Replacement", mrp: 2000 },
              { part: "Charging Port", mrp: 1400 },
              { part: "Back Glass", mrp: 1800 },
              { part: "Speaker", mrp: 1200 },
            ],
          },
          {
            model: "OnePlus 12",
            parts: [
              { part: "Screen Replacement", mrp: 18000 },
              { part: "Battery Replacement", mrp: 2500 },
              { part: "Charging Port", mrp: 1800 },
              { part: "Back Glass", mrp: 2500 },
              { part: "Speaker", mrp: 1500 },
            ],
          },
          {
            model: "OnePlus 12R",
            parts: [
              { part: "Screen Replacement", mrp: 10000 },
              { part: "Battery Replacement", mrp: 2500 },
              { part: "Charging Port", mrp: 1800 },
              { part: "Back Glass", mrp: 2500 },
              { part: "Speaker", mrp: 1500 },
            ],
          },
          {
            model: "OnePlus Open",
            parts: [
              { part: "Screen Replacement", mrp: 30000 },
              { part: "Battery Replacement", mrp: 3500 },
              { part: "Charging Port", mrp: 2500 },
              { part: "Back Glass", mrp: 4000 },
              { part: "Speaker", mrp: 2000 },
            ],
          },
        ],
      },
    ],
  },
];

export default function Pricing() {
  const [search, setSearch] = useState("");
  const [expandedSeries, setExpandedSeries] = useState<Record<string, boolean>>(
    {},
  );

  const toggleSeries = (key: string) => {
    setExpandedSeries((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const searchLower = search.toLowerCase();

  const filterBrand = (brand: BrandData) => {
    if (!searchLower) return brand;
    const filteredSeries = brand.series
      .map((s) => ({
        ...s,
        models: s.models
          .map((m) => ({
            ...m,
            parts: m.parts.filter(
              (p) =>
                m.model.toLowerCase().includes(searchLower) ||
                p.part.toLowerCase().includes(searchLower) ||
                s.series.toLowerCase().includes(searchLower),
            ),
          }))
          .filter((m) => m.parts.length > 0),
      }))
      .filter((s) => s.models.length > 0);
    return { ...brand, series: filteredSeries };
  };

  let globalRowIndex = 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-primary py-14 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-8 text-8xl">📱</div>
          <div className="absolute bottom-4 right-8 text-8xl">🔧</div>
          <div className="absolute top-1/2 left-1/3 text-6xl">💰</div>
        </div>
        <div className="relative container text-center">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/20 text-primary-foreground rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Tag className="h-4 w-4" />
            Transparent Pricing
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
            Best Repair Prices in Faridabad
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-2">
            Up to{" "}
            <span className="font-bold text-2xl bg-primary-foreground/20 px-2 py-0.5 rounded">
              30% Cheaper
            </span>{" "}
            Than Market Price
          </p>
          <p className="text-sm text-primary-foreground/75 max-w-xl mx-auto">
            Prices based on standard market rates from official brand service
            centres. Final price may vary after diagnosis.
          </p>
        </div>
      </div>

      <div className="container py-8">
        {/* Search */}
        <div className="relative mb-8 max-w-lg mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            data-ocid="pricing.search_input"
            className="pl-10 h-11 text-base"
            placeholder="Search model or part (e.g. iPhone 13, Battery)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Brand Tabs */}
        <Tabs defaultValue="apple">
          <TabsList className="flex flex-wrap h-auto gap-1 mb-8 bg-muted p-1.5 rounded-xl">
            {BRANDS.map((brand) => (
              <TabsTrigger
                key={brand.id}
                value={brand.id}
                data-ocid="pricing.brand.tab"
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg"
              >
                <span>{brand.emoji}</span>
                <span>{brand.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {BRANDS.map((brand) => {
            const filtered = filterBrand(brand);
            return (
              <TabsContent key={brand.id} value={brand.id}>
                {filtered.series.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground">
                    <Wrench className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>No results for &ldquo;{search}&rdquo;</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filtered.series.map((series) => {
                      const seriesKey = `${brand.id}-${series.series}`;
                      const isOpen = expandedSeries[seriesKey] !== false; // default open
                      return (
                        <div
                          key={seriesKey}
                          className="border rounded-xl overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSeries(seriesKey)}
                            className="w-full flex items-center justify-between px-5 py-4 bg-muted/40 hover:bg-muted/70 transition-colors text-left"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{brand.emoji}</span>
                              <span className="font-semibold text-base">
                                {series.series}
                              </span>
                              <Badge variant="secondary" className="text-xs">
                                {series.models.length} models
                              </Badge>
                            </div>
                            <span className="text-muted-foreground text-lg">
                              {isOpen ? "▲" : "▼"}
                            </span>
                          </button>

                          {isOpen && (
                            <div className="overflow-x-auto">
                              <table className="w-full text-sm">
                                <thead>
                                  <tr className="border-b bg-muted/20">
                                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                                      Model
                                    </th>
                                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                                      Part / Service
                                    </th>
                                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                                      Market Price
                                    </th>
                                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                                      Our Price
                                    </th>
                                    <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                                      Book
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {series.models.map((model, mi) =>
                                    model.parts.map((part, pi) => {
                                      globalRowIndex++;
                                      const rowOcid = `pricing.model.row.${globalRowIndex}`;
                                      const price = ourPrice(part.mrp);
                                      return (
                                        <tr
                                          key={`${model.model}-${part.part}`}
                                          data-ocid={rowOcid}
                                          className={`border-b last:border-b-0 hover:bg-accent/30 transition-colors ${
                                            pi === 0 && mi > 0
                                              ? "border-t-2 border-border"
                                              : ""
                                          }`}
                                        >
                                          <td className="px-4 py-3 font-medium">
                                            {pi === 0 ? model.model : ""}
                                          </td>
                                          <td className="px-4 py-3 text-muted-foreground">
                                            {part.part}
                                          </td>
                                          <td className="px-4 py-3 text-right">
                                            <span className="line-through text-muted-foreground">
                                              ₹
                                              {part.mrp.toLocaleString("en-IN")}
                                            </span>
                                          </td>
                                          <td className="px-4 py-3 text-right">
                                            <div className="flex items-center justify-end gap-1.5">
                                              <span className="font-bold text-green-700 dark:text-green-400">
                                                ₹{price.toLocaleString("en-IN")}
                                              </span>
                                              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs px-1.5 py-0">
                                                30% OFF
                                              </Badge>
                                            </div>
                                          </td>
                                          <td className="px-4 py-3 text-center">
                                            <Link to="/book">
                                              <Button
                                                data-ocid="pricing.book.button"
                                                size="sm"
                                                variant="outline"
                                                className="text-xs h-7 px-3"
                                              >
                                                Book Now
                                              </Button>
                                            </Link>
                                          </td>
                                        </tr>
                                      );
                                    }),
                                  )}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Disclaimer */}
        <div className="mt-10 p-4 bg-muted/50 rounded-xl text-sm text-muted-foreground text-center border">
          <strong>Note:</strong> Prices shown are based on standard market rates
          from official brand service centres. Final price may vary after device
          diagnosis. All prices are inclusive of labour charges. Call{" "}
          <a
            href="tel:+918800181749"
            className="font-medium text-foreground hover:underline"
          >
            +91-8800181749
          </a>{" "}
          for a free estimate.
        </div>
      </div>
    </div>
  );
}
