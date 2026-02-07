
import React, { useState, useEffect } from 'react';
import { EDUCATION_OFFICES } from './constants';
import { SchoolInfo, MealInfo } from './types';
import { fetchSchoolList, fetchMealInfo, formatDateForAPI } from './services/neisService';
import MealCard from './components/MealCard';

const App: React.FC = () => {
  const [officeCode, setOfficeCode] = useState(EDUCATION_OFFICES[0].code);
  const [schoolName, setSchoolName] = useState('');
  const [fromDate, setFromDate] = useState(new Date().toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [schools, setSchools] = useState<SchoolInfo[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<SchoolInfo | null>(null);
  const [meals, setMeals] = useState<MealInfo[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [searchingSchools, setSearchingSchools] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-search for schools as user types (debounced)
  useEffect(() => {
    if (schoolName.length < 2) {
      setSchools([]);
      return;
    }

    const timer = setTimeout(async () => {
      setSearchingSchools(true);
      try {
        const list = await fetchSchoolList(schoolName, officeCode);
        setSchools(list);
      } catch (err) {
        console.error(err);
      } finally {
        setSearchingSchools(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [schoolName, officeCode]);

  const handleSearch = async () => {
    if (!selectedSchool) {
      setError('조회할 학교를 선택해주세요.');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const start = fromDate.replace(/-/g, '');
      const end = toDate.replace(/-/g, '');
      const data = await fetchMealInfo(selectedSchool.ATPT_OFCDC_SC_CODE, selectedSchool.SD_SCHUL_CODE, start, end);
      
      if (data.length === 0) {
        setError('해당 기간에 등록된 급식 정보가 없습니다.');
      }
      setMeals(data);
    } catch (err) {
      setError('급식 정보를 불러오는 중 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const selectSchool = (school: SchoolInfo) => {
    setSelectedSchool(school);
    setSchoolName(school.SCHUL_NM);
    setSchools([]);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight">급식정보 한눈에</h1>
          </div>
          <div className="text-xs font-medium text-slate-400 hidden sm:block">
            NEIS Open API Service
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1 h-4 bg-blue-500 rounded-full"></span>
                학교 검색
              </h2>
              
              <div className="space-y-4">
                {/* Office Select */}
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">교육청 선택</label>
                  <select 
                    value={officeCode}
                    onChange={(e) => setOfficeCode(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none transition-colors"
                  >
                    {EDUCATION_OFFICES.map(office => (
                      <option key={office.code} value={office.code}>{office.name}</option>
                    ))}
                  </select>
                </div>

                {/* School Name Input */}
                <div className="relative">
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">학교명</label>
                  <input 
                    type="text"
                    value={schoolName}
                    onChange={(e) => {
                      setSchoolName(e.target.value);
                      setSelectedSchool(null);
                    }}
                    placeholder="학교명을 입력하세요 (2자 이상)"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none transition-colors"
                  />
                  {searchingSchools && (
                    <div className="absolute right-3 top-[34px]">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                    </div>
                  )}
                  
                  {/* School Suggestions Dropdown */}
                  {schools.length > 0 && !selectedSchool && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-xl max-h-60 overflow-y-auto">
                      {schools.map(school => (
                        <button
                          key={school.SD_SCHUL_CODE}
                          onClick={() => selectSchool(school)}
                          className="w-full text-left px-4 py-3 hover:bg-slate-50 border-b border-slate-50 last:border-0 transition-colors"
                        >
                          <div className="text-sm font-semibold text-slate-800">{school.SCHUL_NM}</div>
                          <div className="text-[10px] text-slate-400">{school.ORG_RDNMA}</div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Date Picker */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">시작일</label>
                    <input 
                      type="date"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg p-2.5 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">종료일</label>
                    <input 
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg p-2.5 outline-none"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <button 
                  onClick={handleSearch}
                  disabled={loading || !selectedSchool}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      급식 조회하기
                    </>
                  )}
                </button>
              </div>
            </div>

            {selectedSchool && (
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">선택된 학교</div>
                <div className="text-sm font-bold text-blue-900">{selectedSchool.SCHUL_NM}</div>
                <div className="text-[11px] text-blue-700 mt-1">{selectedSchool.ORG_RDNMA}</div>
              </div>
            )}
          </aside>

          {/* Results Area */}
          <div className="lg:col-span-3">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl mb-6 flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}

            {!loading && meals.length === 0 && !error && (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">학교를 검색해 보세요</h3>
                <p className="text-slate-400 max-w-xs mx-auto">
                  시도 교육청을 선택하고 학교 이름을 입력하면 오늘의 급식 정보를 확인할 수 있습니다.
                </p>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 h-64 animate-pulse">
                    <div className="h-4 bg-slate-100 rounded w-1/4 mb-4"></div>
                    <div className="h-8 bg-slate-100 rounded w-1/2 mb-6"></div>
                    <div className="space-y-3">
                      <div className="h-3 bg-slate-100 rounded w-full"></div>
                      <div className="h-3 bg-slate-100 rounded w-5/6"></div>
                      <div className="h-3 bg-slate-100 rounded w-4/6"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {meals.map((meal, idx) => (
                  <MealCard key={`${meal.MLSV_YMD}-${meal.MMEAL_SC_NM}-${idx}`} meal={meal} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">본 서비스는 공공데이터포털의 NEIS 교육행정정보시스템 오픈 API를 활용합니다.</p>
          <p className="text-slate-300 text-xs mt-2">© 2024 School Meal Explorer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
