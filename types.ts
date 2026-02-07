
export interface EducationOffice {
  code: string;
  name: string;
}

export interface SchoolInfo {
  ATPT_OFCDC_SC_CODE: string; // 시도교육청코드
  SD_SCHUL_CODE: string;      // 표준학교코드
  SCHUL_NM: string;           // 학교명
  ENG_SCHUL_NM: string;
  SCHUL_KND_SC_NM: string;
  LCTN_SC_NM: string;
  JU_ORG_NM: string;
  FOND_SC_NM: string;
  ORG_RDNZC: string;
  ORG_RDNMA: string;
}

export interface MealInfo {
  MLSV_YMD: string;           // 급식일자
  MMEAL_SC_NM: string;        // 식사명 (조식/중식/석식)
  DDISH_NM: string;           // 요리명
  ORPLC_INFO: string;         // 원산지정보
  CAL_INFO: string;           // 칼로리정보
  NTR_INFO: string;           // 영양정보
  MLSV_FGR: string;           // 급식인원
}

export interface APIError {
  code: string;
  message: string;
}
