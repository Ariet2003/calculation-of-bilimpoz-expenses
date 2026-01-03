"use client";

import { useState, useMemo } from "react";

interface Category {
  id: string;
  name: string;
  percentage: number;
}

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#ff7300",
  "#8dd1e1",
];

const DEFAULT_CATEGORIES: Category[] = [
  { id: "1", name: "Математика (Кыргызский)", percentage: 15 },
  { id: "2", name: "Математика (Русский)", percentage: 15 },
  { id: "3", name: "Кыргызский язык", percentage: 15 },
  { id: "4", name: "Русский язык", percentage: 15 },
  { id: "5", name: "AI Платформа", percentage: 12 },
  { id: "6", name: "Хостинг и хранилище", percentage: 6 },
  { id: "7", name: "Администратор", percentage: 6 },
  { id: "8", name: "Маркетинг (SMM & Реклама)", percentage: 16 },
];

export default function Home() {
  const [tariffPrice, setTariffPrice] = useState(3000);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [selectedSubject, setSelectedSubject] = useState("Кыргызский язык");
  const [teacherPercentage, setTeacherPercentage] = useState(35);

  const totalPercentage = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.percentage, 0),
    [categories]
  );

  const chartData = useMemo(
    () =>
      categories.map((cat) => ({
        name: cat.name,
        value: cat.percentage,
        amount: (tariffPrice * cat.percentage) / 100,
      })),
    [categories, tariffPrice]
  );

  const selectedSubjectData = useMemo(() => {
    const subject = categories.find((cat) => cat.name === selectedSubject);
    if (!subject) return null;

    const subjectShare = (tariffPrice * subject.percentage) / 100;
    const teacherRevenuePerSale = (subjectShare * teacherPercentage) / 100;

    return {
      subjectShare,
      teacherRevenuePerSale,
      revenue100: teacherRevenuePerSale * 100,
      revenue500: teacherRevenuePerSale * 500,
      revenue1000: teacherRevenuePerSale * 1000,
    };
  }, [categories, selectedSubject, tariffPrice, teacherPercentage]);

  const handleCategoryChange = (
    id: string,
    field: "name" | "percentage",
    value: string | number
  ) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id
          ? { ...cat, [field]: field === "percentage" ? Number(value) : value }
          : cat
      )
    );
  };

  const handleAddCategory = () => {
    const newId = String(Date.now());
    setCategories([
      ...categories,
      { id: newId, name: "Новая категория", percentage: 0 },
    ]);
  };

  const handleRemoveCategory = (id: string) => {
    if (categories.length <= 1) return;
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const getCategoryColor = (categoryName: string) => {
    const index = categories.findIndex((cat) => cat.name === categoryName);
    return COLORS[index % COLORS.length];
  };

  return (
    <div className="min-h-screen bg-slate-900 py-4 sm:py-8 px-3 sm:px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-2 text-center">
          Калькулятор распределения доходов
        </h1>
        <p className="text-center text-slate-400 mb-4 sm:mb-8 text-sm sm:text-base">
          Вариант A — процент от доли предмета
        </p>

        {/* Tariff Price Input */}
        <div className="bg-slate-800 rounded-lg shadow-lg p-4 sm:p-6 mb-4 sm:mb-6 border border-slate-700">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Цена тарифа (сом)
          </label>
          <input
            type="number"
            value={tariffPrice}
            onChange={(e) => setTariffPrice(Number(e.target.value))}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-100 placeholder-slate-400"
            min="0"
          />
        </div>

        <div className="mb-4 sm:mb-6">
          {/* Categories List */}
          <div className="bg-slate-800 rounded-lg shadow-lg p-4 sm:p-6 border border-slate-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-slate-100">
                Категории расходов / доходов
              </h2>
              <button
                onClick={handleAddCategory}
                className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
              >
                + Добавить
              </button>
            </div>

            <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="border border-slate-600 rounded-md p-3 hover:border-blue-500 transition-colors bg-slate-700/50"
                >
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-2">
                    <input
                      type="text"
                      value={category.name}
                      onChange={(e) =>
                        handleCategoryChange(category.id, "name", e.target.value)
                      }
                      className="flex-1 px-3 py-1.5 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-100 text-sm"
                    />
                    <button
                      onClick={() => handleRemoveCategory(category.id)}
                      className="px-3 py-1.5 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={categories.length <= 1}
                    >
                      Удалить
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      value={category.percentage}
                      onChange={(e) =>
                        handleCategoryChange(
                          category.id,
                          "percentage",
                          e.target.value
                        )
                      }
                      className="w-20 sm:w-24 px-3 py-1.5 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-100 text-sm"
                      min="0"
                      max="100"
                      step="0.1"
                    />
                    <span className="text-sm text-slate-400">%</span>
                    <span className="flex-1 text-sm font-medium text-slate-300 min-w-[120px]">
                      ={" "}
                      {((tariffPrice * category.percentage) / 100).toFixed(2)}{" "}
                      сом
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`pt-4 border-t ${
                totalPercentage === 100
                  ? "border-green-500"
                  : "border-red-500"
              }`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <span className="font-semibold text-slate-300">
                  Общая сумма процентов:
                </span>
                <span
                  className={`font-bold ${
                    totalPercentage === 100 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {totalPercentage.toFixed(2)}%
                </span>
              </div>
              {totalPercentage !== 100 && (
                <p className="text-red-400 text-sm mt-1">
                  ⚠️ Сумма должна равняться 100%
                </p>
              )}
            </div>
          </div>

          {/* Визуализация категорий с прогресс-барами */}
          <div className="bg-slate-800 rounded-lg shadow-lg p-4 sm:p-6 border border-slate-700 mt-4 sm:mt-6">
            <h2 className="text-lg sm:text-xl font-semibold text-slate-100 mb-4">
              Распределение тарифа по категориям
            </h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {chartData.map((entry, index) => {
                const color = entry.name === selectedSubject
                  ? "#FF6B6B"
                  : COLORS[index % COLORS.length];
                return (
                  <div
                    key={entry.name}
                    className="space-y-1"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-sm sm:text-base text-slate-300 truncate">
                          {entry.name}
                        </span>
                      </div>
                      <span className="text-sm sm:text-base font-semibold text-slate-100 flex-shrink-0 ml-2">
                        {entry.value}%
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${entry.value}%`,
                          backgroundColor: color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Subject Revenue Calculation */}
        <div className="bg-slate-800 rounded-lg shadow-lg p-4 sm:p-6 mb-4 sm:mb-6 border border-slate-700">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-100 mb-4">
            Расчет дохода по предмету
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Выберите предмет
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-100"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name} className="bg-slate-700">
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Процент учителя от доли предмета
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={teacherPercentage}
                    onChange={(e) =>
                      setTeacherPercentage(Number(e.target.value))
                    }
                    className="w-32 px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-100"
                    min="0"
                    max="100"
                    step="0.1"
                  />
                  <span className="text-slate-400">%</span>
                </div>
              </div>

              {selectedSubjectData && (
                <div className="bg-blue-900/30 border border-blue-700/50 rounded-md p-4 space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between gap-2">
                    <span className="text-slate-300">Доля предмета:</span>
                    <span className="font-semibold text-slate-100">
                      {selectedSubjectData.subjectShare.toFixed(2)} сом
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-2">
                    <span className="text-slate-300">
                      Доход учителя за 1 продажу:
                    </span>
                    <span className="font-semibold text-blue-400">
                      {selectedSubjectData.teacherRevenuePerSale.toFixed(2)} сом
                    </span>
                  </div>
                </div>
              )}
            </div>

            {selectedSubjectData && (
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-200">
                  Доход учителя при разных объемах продаж:
                </h3>
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-2 p-3 bg-slate-700/50 rounded-md border border-slate-600">
                    <span className="text-slate-300">100 продаж:</span>
                    <span className="font-bold text-green-400">
                      {selectedSubjectData.revenue100.toFixed(2)} сом
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-2 p-3 bg-slate-700/50 rounded-md border border-slate-600">
                    <span className="text-slate-300">500 продаж:</span>
                    <span className="font-bold text-green-400">
                      {selectedSubjectData.revenue500.toFixed(2)} сом
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-2 p-3 bg-slate-700/50 rounded-md border border-slate-600">
                    <span className="text-slate-300">1000 продаж:</span>
                    <span className="font-bold text-green-400">
                      {selectedSubjectData.revenue1000.toFixed(2)} сом
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
