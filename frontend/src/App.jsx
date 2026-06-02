import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Icons from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const App = () => {
  const [hustles, setHustles] = useState([]);
  const [selectedHustle, setSelectedHustle] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHustles();
  }, []);

  const fetchHustles = async () => {
    try {
      const response = await axios.get(`${API_URL}/hustles`);
      setHustles(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching hustles:", error);
      setLoading(false);
    }
  };

  const IconComponent = ({ name, ...props }) => {
    const Icon = Icons[name] || Icons.HelpCircle;
    return <Icon {...props} />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (hustles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen p-6 text-center">
        <Icons.AlertCircle size={48} className="text-red-500 mb-4" />
        <h2 className="text-xl font-bold mb-2">Couldn't load hustles</h2>
        <p className="text-gray-600 mb-6">Make sure the backend server is running at {API_URL}</p>
        <button
          onClick={fetchHustles}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Lesson Detail View
  if (currentLesson) {
    return (
      <div className="min-h-screen bg-white pb-20">
        <div className="bg-blue-600 p-4 flex items-center text-white sticky top-0 z-10">
          <button onClick={() => setCurrentLesson(null)} className="mr-4">
            <Icons.ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold truncate">{currentLesson.title}</h1>
        </div>
        <div className="p-6">
          <div className="prose prose-blue lg:prose-xl">
            <p className="text-gray-700 leading-relaxed text-lg">
              {currentLesson.content}
            </p>
          </div>
          <button
            onClick={() => setCurrentLesson(null)}
            className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg active:bg-blue-700 transition"
          >
            Complete Lesson
          </button>
        </div>
      </div>
    );
  }

  // Hustle Detail View
  if (selectedHustle) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-blue-600 p-4 flex items-center text-white sticky top-0 z-10">
          <button onClick={() => setSelectedHustle(null)} className="mr-4">
            <Icons.ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">{selectedHustle.title}</h1>
        </div>
        <div className="p-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
            <h2 className="text-lg font-semibold mb-2">About this hustle</h2>
            <p className="text-gray-600">{selectedHustle.description}</p>
          </div>

          <h2 className="text-lg font-semibold mb-4 ml-2">Lessons</h2>
          <div className="space-y-3">
            {selectedHustle.lessons.map((lesson, index) => (
              <button
                key={lesson.id}
                onClick={() => setCurrentLesson(lesson)}
                className="w-full bg-white p-4 rounded-xl shadow-sm flex items-center justify-between active:bg-gray-50 transition"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold mr-4">
                    {index + 1}
                  </div>
                  <span className="font-medium text-gray-800">{lesson.title}</span>
                </div>
                <Icons.ChevronRight className="text-gray-400" size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-blue-600 p-6 rounded-b-[2rem] shadow-lg mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Master Your Hustle</h1>
        <p className="text-blue-100">Learn the best ways to earn online</p>
      </header>

      <main className="px-4">
        <h2 className="text-xl font-bold mb-4 ml-2">Choose your path</h2>
        <div className="grid gap-4">
          {hustles.map((hustle) => (
            <div
              key={hustle.id}
              onClick={() => setSelectedHustle(hustle)}
              className="bg-white p-5 rounded-2xl shadow-sm flex items-start active:scale-[0.98] transition-transform cursor-pointer border border-transparent hover:border-blue-200"
            >
              <div className="bg-blue-50 p-3 rounded-xl mr-4 text-blue-600">
                <IconComponent name={hustle.icon} size={28} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800">{hustle.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                  {hustle.description}
                </p>
                <div className="mt-3 flex items-center text-blue-600 text-sm font-semibold">
                  <span>Start Learning</span>
                  <Icons.ArrowRight size={16} className="ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Navigation (Decorative for now) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-around items-center">
        <div className="flex flex-col items-center text-blue-600">
          <Icons.Home size={24} />
          <span className="text-[10px] mt-1 font-medium">Home</span>
        </div>
        <div className="flex flex-col items-center text-gray-400">
          <Icons.BookOpen size={24} />
          <span className="text-[10px] mt-1 font-medium">My Courses</span>
        </div>
        <div className="flex flex-col items-center text-gray-400">
          <Icons.User size={24} />
          <span className="text-[10px] mt-1 font-medium">Profile</span>
        </div>
      </nav>
    </div>
  );
};

export default App;
