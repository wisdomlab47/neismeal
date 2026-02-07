
import React from 'react';
import { MealInfo } from '../types';
import { cleanMenuString, formatDisplayDate } from '../services/neisService';

interface MealCardProps {
  meal: MealInfo;
}

const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  const menus = cleanMenuString(meal.DDISH_NM);
  const calories = meal.CAL_INFO;
  
  // Icon mapping based on meal type
  const getMealIcon = (type: string) => {
    switch (type) {
      case '조식': return '🌅';
      case '중식': return '☀️';
      case '석식': return '🌙';
      default: return '🍴';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 transition-all hover:shadow-md hover:border-blue-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-1">{formatDisplayDate(meal.MLSV_YMD)}</h4>
          <div className="flex items-center gap-2">
            <span className="text-xl">{getMealIcon(meal.MMEAL_SC_NM)}</span>
            <h3 className="text-lg font-bold text-slate-800">{meal.MMEAL_SC_NM}</h3>
          </div>
        </div>
        <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold">
          {calories}
        </span>
      </div>

      <ul className="space-y-2 mb-4">
        {menus.map((item, idx) => (
          <li key={idx} className="text-slate-700 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
            {item}
          </li>
        ))}
      </ul>

      <div className="pt-4 border-t border-slate-50">
        <details className="cursor-pointer group">
          <summary className="text-xs text-slate-400 list-none flex justify-between items-center group-open:mb-2">
            <span>영양 정보 & 원산지</span>
            <svg className="w-4 h-4 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="text-[10px] text-slate-500 bg-slate-50 p-3 rounded-lg leading-relaxed whitespace-pre-wrap">
            <div className="mb-2 font-semibold">[원산지]</div>
            <p className="mb-2">{meal.ORPLC_INFO.replace(/<br\/>/g, ', ')}</p>
            <div className="font-semibold">[영양소]</div>
            <p>{meal.NTR_INFO.replace(/<br\/>/g, ', ')}</p>
          </div>
        </details>
      </div>
    </div>
  );
};

export default MealCard;
