import React from 'react';


const calculateAverage = (grades: number[]): number => {
  if (grades.length === 0) return 0;
  const sum = grades.reduce((acc, curr) => acc + curr, 0);
  return sum / grades.length;
};

const GradeCalculator: React.FC = () => {

  const myGrades: number[] = [85, 90, 78, 100, 92];

  
  const average = calculateAverage(myGrades);

  return (
    <div className="p-6 border border-blue-200 rounded-xl bg-blue-50 shadow-md max-w-sm mx-auto mt-4">
      <h2 className="text-xl font-bold text-blue-800 mb-3 text-center">
        Calculadora de Notas
      </h2>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700">Calificaciones:</p>
        <div className="flex gap-2 flex-wrap mt-1">
          {myGrades.map((grade, index) => (
            <span 
              key={index} 
              className="bg-white border border-blue-300 px-3 py-1 rounded-full text-sm font-medium"
            >
              {grade}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-blue-200 text-center">
        <p className="text-gray-600">El promedio final es:</p>
        <p className="text-3xl font-black text-blue-600">{average.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default GradeCalculator;