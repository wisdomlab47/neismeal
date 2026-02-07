
import { NEIS_API_KEY } from '../constants';
import { SchoolInfo, MealInfo } from '../types';

const BASE_URL = 'https://open.neis.go.kr/hub';

export const fetchSchoolList = async (schoolName: string, officeCode: string): Promise<SchoolInfo[]> => {
  const params = new URLSearchParams({
    KEY: NEIS_API_KEY,
    Type: 'json',
    pIndex: '1',
    pSize: '100',
    SCHUL_NM: schoolName,
    ATPT_OFCDC_SC_CODE: officeCode,
  });

  const response = await fetch(`${BASE_URL}/schoolInfo?${params.toString()}`);
  const data = await response.json();

  if (data.RESULT && data.RESULT.CODE !== 'INFO-000') {
    return [];
  }

  if (data.schoolInfo) {
    return data.schoolInfo[1].row;
  }

  return [];
};

export const fetchMealInfo = async (
  officeCode: string,
  schoolCode: string,
  fromDate: string,
  toDate: string
): Promise<MealInfo[]> => {
  const params = new URLSearchParams({
    KEY: NEIS_API_KEY,
    Type: 'json',
    pIndex: '1',
    pSize: '100',
    ATPT_OFCDC_SC_CODE: officeCode,
    SD_SCHUL_CODE: schoolCode,
    MLSV_FROM_YMD: fromDate,
    MLSV_TO_YMD: toDate,
  });

  const response = await fetch(`${BASE_URL}/mealServiceDietInfo?${params.toString()}`);
  const data = await response.json();

  if (data.RESULT && data.RESULT.CODE !== 'INFO-000') {
    return [];
  }

  if (data.mealServiceDietInfo) {
    return data.mealServiceDietInfo[1].row;
  }

  return [];
};

// Utility to clean NEIS menu strings (removes numbers, brackets, etc.)
export const cleanMenuString = (menu: string): string[] => {
  return menu
    .split('<br/>')
    .map(item => item.replace(/[0-9.*()]/g, '').trim())
    .filter(item => item.length > 0);
};

export const formatDateForAPI = (date: Date): string => {
  return date.toISOString().split('T')[0].replace(/-/g, '');
};

export const formatDisplayDate = (dateStr: string): string => {
  const year = dateStr.substring(0, 4);
  const month = dateStr.substring(4, 6);
  const day = dateStr.substring(6, 8);
  const date = new Date(`${year}-${month}-${day}`);
  const weekDays = ['일', '월', '화', '수', '목', '금', '토'];
  return `${year}년 ${month}월 ${day}일 (${weekDays[date.getDay()]})`;
};
