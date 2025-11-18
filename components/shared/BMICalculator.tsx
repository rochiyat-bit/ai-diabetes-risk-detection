'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateBMI, getBMICategory } from '@/lib/utils/formatters';

interface BMICalculatorProps {
  onBMICalculated: (bmi: number) => void;
}

export default function BMICalculator({ onBMICalculated }: BMICalculatorProps) {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [bmi, setBMI] = useState<number | null>(null);

  const handleCalculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (w > 0 && h > 0) {
      const calculatedBMI = calculateBMI(w, h);
      setBMI(calculatedBMI);
      onBMICalculated(calculatedBMI);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Kalkulator BMI</CardTitle>
        <CardDescription>
          Hitung Body Mass Index (BMI) Anda untuk melanjutkan
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="weight">Berat Badan (kg)</Label>
            <Input
              id="weight"
              type="number"
              placeholder="70"
              value={weight}
              onChange={(e) => {
                setWeight(e.target.value);
                if (height) handleCalculate();
              }}
              onBlur={handleCalculate}
            />
          </div>
          <div>
            <Label htmlFor="height">Tinggi Badan (cm)</Label>
            <Input
              id="height"
              type="number"
              placeholder="170"
              value={height}
              onChange={(e) => {
                setHeight(e.target.value);
                if (weight) handleCalculate();
              }}
              onBlur={handleCalculate}
            />
          </div>
        </div>

        {bmi !== null && (
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">BMI Anda:</p>
            <p className="text-2xl font-bold text-primary">{bmi}</p>
            <p className="text-sm text-gray-600">Kategori: {getBMICategory(bmi)}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
