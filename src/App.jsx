import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Settings,
  Utensils,
  Coffee,
  Moon,
  Sun,
  Plus,
  X,
  Sparkles,
  Search,
  BookOpen,
  RefreshCw,
  Image as ImageIcon,
  Smile,
  ChefHat,
} from 'lucide-react';

export default function App() {
  // === 请在这里替换为你的专属称谓！ ===
  const YOUR_GIRLFRIEND_NAME = '黄吉'; // 你女朋友的名字
  const YOUR_PET_NAME = '宝宝'; // 你对她的爱称，比如：宝宝、小可爱、丫头等
  // ======================================

  const defaultMenu = {
    breakfast: [
      '皮蛋瘦肉粥',
      '葱油拌面',
      '西红柿鸡蛋面',
      '抱蛋煎饺',
      '牛奶燕麦粥',
      '蔬菜鸡蛋饼',
      '厚蛋烧',
      '阳春面',
      '小米南瓜粥',
      '三明治',
      '馄饨',
      '肉丝手擀面',
      '蛋煎馒头片',
      '豆浆油条',
      '全麦吐司',
    ],
    lunch: [
      '红烧肉',
      '糖醋排骨',
      '可乐鸡翅',
      '鱼香肉丝',
      '宫保鸡丁',
      '番茄炒蛋',
      '土豆炖牛腩',
      '蒜苔炒肉',
      '辣椒炒肉',
      '口水鸡',
      '麻婆豆腐',
      '酸菜鱼',
      '回锅肉',
      '地三鲜',
      '黄焖鸡',
      '蒜蓉西兰花',
      '香菇滑鸡',
      '红烧茄子',
      '干煸四季豆',
      '粉蒸肉',
    ],
    dinner: [
      '清蒸鲈鱼',
      '玉米排骨汤',
      '白灼虾',
      '蚝油生菜',
      '凉拌黄瓜',
      '鲫鱼豆腐汤',
      '丝瓜炒蛋',
      '冬瓜丸子汤',
      '蒜蓉蒸虾',
      '香煎豆腐',
      '罗宋汤',
      '紫菜蛋花汤',
      '清炒时蔬',
      '芹菜香干',
      '山药排骨汤',
      '减脂鸡胸肉沙拉',
      '番茄巴沙鱼',
      '虾仁滑蛋',
      '蒸水蛋',
      '什锦炒饭',
    ],
    snack: [
      '自制水果捞',
      '红糖冰粉',
      '烤红薯',
      '银耳莲子汤',
      '冰糖雪梨',
      '自制爆米花',
      '无糖酸奶',
      '水果沙拉',
      '煮玉米',
      '绿豆汤',
    ],
  };

  const [menu, setMenu] = useState(defaultMenu);
  const [mealType, setMealType] = useState('lunch');
  const [currentFood, setCurrentFood] = useState('点击开始');
  const [foodImage, setFoodImage] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [isSearchingImage, setIsSearchingImage] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newFoodInput, setNewFoodInput] = useState('');

  const intervalRef = useRef(null);

  const mealConfig = {
    breakfast: {
      icon: <Coffee className="w-5 h-5" />,
      label: '早餐',
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      btn: 'bg-amber-500',
    },
    lunch: {
      icon: <Sun className="w-5 h-5" />,
      label: '午餐',
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      btn: 'bg-orange-500',
    },
    dinner: {
      icon: <Utensils className="w-5 h-5" />,
      label: '晚餐',
      color: 'text-rose-600',
      bg: 'bg-rose-50',
      btn: 'bg-rose-500',
    },
    snack: {
      icon: <Moon className="w-5 h-5" />,
      label: '夜宵',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      btn: 'bg-purple-500',
    },
  };

  // 优化后的图片URL生成 (增加更多描述词)
  const getImageUrl = (foodName) => {
    // 强制增加中餐、家常、特写等关键词，提高图片精度
    const prompt = `realistic photo of delicious chinese home-cooked dish ${foodName}, food photography, high quality, 4k, close up, studio light, no text, served on a plate`;
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(
      prompt
    )}?width=600&height=400&nologo=true&seed=${Math.random()}`;
  };

  const toggleRoll = () => {
    if (isRolling) {
      clearInterval(intervalRef.current);
      setIsRolling(false);
      setIsSearchingImage(true);

      setTimeout(() => {
        setFoodImage(getImageUrl(currentFood));
        setIsSearchingImage(false);
      }, 800);
    } else {
      setIsRolling(true);
      setFoodImage(null);
      const foods = menu[mealType];
      intervalRef.current = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * foods.length);
        setCurrentFood(foods[randomIndex]);
      }, 60);
    }
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleTypeChange = (type) => {
    if (isRolling) toggleRoll();
    setMealType(type);
    setCurrentFood('点击开始');
    setFoodImage(null);
  };

  const handleAddFood = () => {
    if (!newFoodInput.trim()) return;
    setMenu((prev) => ({
      ...prev,
      [mealType]: [...prev[mealType], newFoodInput.trim()],
    }));
    setNewFoodInput('');
  };

  const handleRemoveFood = (foodToRemove) => {
    setMenu((prev) => ({
      ...prev,
      [mealType]: prev[mealType].filter((item) => item !== foodToRemove),
    }));
  };

  const openRecipe = () => {
    if (currentFood === '点击开始') return;
    window.open(
      `https://www.xiachufang.com/search/?keyword=${currentFood}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-orange-100 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/50 ring-4 ring-white/30">
        {/* 顶部 */}
        <div
          className={`${mealConfig[mealType].btn} transition-colors duration-500 p-4 text-white relative shadow-lg`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                <ChefHat className="w-5 h-5 text-white" />{' '}
                {/* 替换为厨师帽图标 */}
              </div>
              <div>
                <h1 className="font-bold text-lg leading-none">
                  {YOUR_GIRLFRIEND_NAME}今天吃什么呀？
                </h1>{' '}
                {/* 定制化标题 */}
                <p className="text-xs text-white/80 mt-1">
                  🥳 {YOUR_PET_NAME}的专属干饭神器！
                </p>{' '}
                {/* 定制化副标题 */}
              </div>
            </div>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 主体 */}
        <div className="p-6">
          {!showSettings ? (
            <>
              {/* 类别选择 */}
              <div className="flex justify-between bg-gray-100/80 p-1 rounded-2xl mb-6">
                {Object.keys(mealConfig).map((type) => (
                  <button
                    key={type}
                    onClick={() => handleTypeChange(type)}
                    className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl text-xs font-medium transition-all duration-300 ${
                      mealType === type
                        ? 'bg-white text-gray-800 shadow-sm'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <div
                      className={`mb-1 ${
                        mealType === type ? mealConfig[type].color : ''
                      }`}
                    >
                      {mealConfig[type].icon}
                    </div>
                    {mealConfig[type].label}
                  </button>
                ))}
              </div>

              {/* 图片展示区 */}
              <div className="relative aspect-video bg-gray-100 rounded-2xl mb-6 overflow-hidden shadow-inner flex items-center justify-center group">
                {isRolling ? (
                  <div className="flex flex-col items-center text-gray-400 animate-pulse">
                    <RefreshCw className="w-8 h-8 animate-spin mb-2" />
                    <span className="text-xs">快速翻阅菜谱中...</span>
                  </div>
                ) : isSearchingImage ? (
                  <div className="flex flex-col items-center text-gray-500">
                    <Search className="w-8 h-8 animate-bounce mb-2 text-rose-400" />
                    <span className="text-xs">
                      正在为{YOUR_PET_NAME}搜索图片...
                    </span>{' '}
                    {/* 定制化提示 */}
                  </div>
                ) : foodImage ? (
                  <>
                    <img
                      src={foodImage}
                      alt={currentFood}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.target.onerror = null;
                        setFoodImage('error'); // 如果图片加载失败，显示错误状态
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-8">
                      <p className="text-white text-xs font-medium flex items-center gap-1">
                        <ImageIcon className="w-3 h-3" />
                        已为{YOUR_PET_NAME}找到参考图
                      </p>
                    </div>
                  </>
                ) : (
                  // 图片加载失败或者未开始状态
                  <div className="text-gray-300 flex flex-col items-center">
                    {foodImage === 'error' ? (
                      <div className="flex flex-col items-center text-gray-400">
                        <Smile className="w-10 h-10 mb-2" />
                        <span className="text-xs">
                          图片加载失败了，换一个试试？
                        </span>
                      </div>
                    ) : (
                      <>
                        <Heart className="w-12 h-12 mb-2 opacity-20" />
                        <span className="text-xs">点击下方按钮开始</span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* 菜名展示 */}
              <div className="text-center mb-8 relative z-10">
                <h2
                  className={`text-3xl font-black tracking-tight mb-2 ${mealConfig[mealType].color}`}
                >
                  {currentFood === '点击开始'
                    ? `还没决定呢，${YOUR_PET_NAME}`
                    : currentFood}{' '}
                  {/* 定制化初始文案 */}
                </h2>
                <div className="h-6 flex items-center justify-center gap-4">
                  {!isRolling && currentFood !== '点击开始' && (
                    <button
                      onClick={openRecipe}
                      className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>查看做法</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 按钮组 */}
              <div className="space-y-3">
                <button
                  onClick={toggleRoll}
                  disabled={isSearchingImage}
                  className={`w-full py-4 rounded-2xl text-lg font-bold text-white shadow-lg transform active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 
                    ${isSearchingImage ? 'opacity-70 cursor-wait' : ''}
                    ${isRolling ? 'bg-gray-400' : mealConfig[mealType].btn}
                  `}
                >
                  {isRolling
                    ? '停！就吃这个！'
                    : currentFood === '点击开始'
                    ? `✨ 帮${YOUR_PET_NAME}选一个 ✨`
                    : '这个不喜欢，换个口味！'}{' '}
                  {/* 定制化按钮文案 */}
                </button>
              </div>
            </>
          ) : (
            // 设置界面 (保持不变，增加了数据)
            <div className="animate-fadeIn h-[450px] flex flex-col">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-800">
                  编辑{YOUR_PET_NAME}的专属菜单
                </h2>{' '}
                {/* 定制化标题 */}
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-sm text-rose-500 font-medium"
                >
                  完成
                </button>
              </div>

              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newFoodInput}
                  onChange={(e) => setNewFoodInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddFood()}
                  placeholder="输入新菜名..."
                  className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-rose-100 text-sm"
                />
                <button
                  onClick={handleAddFood}
                  className="bg-gray-800 text-white p-3 rounded-xl"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {menu[mealType].length === 0 ? (
                  <div className="text-center text-gray-400 py-8">
                    {YOUR_PET_NAME}的菜单空空如也，快添加点爱吃的吧！
                  </div>
                ) : (
                  menu[mealType].map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-xl"
                    >
                      <span className="text-gray-700 font-medium text-sm">
                        {item}
                      </span>
                      <button
                        onClick={() => handleRemoveFood(item)}
                        className="text-gray-300 hover:text-red-500 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
