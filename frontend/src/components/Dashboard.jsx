import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import RegisterPage from './RegisterPage';
import { 
  LogOut, 
  TrendingUp, 
  User, 
  Smartphone, 
  Lock, 
  ShieldCheck, 
  UserPlus, 
  CheckCircle, 
  AlertCircle, 
  Egg, 
  UserCheck,
  Search,
  Settings
} from 'lucide-react';

const Dashboard = () => {
  const { user, logout, updateProfile, searchFarmer, fixFarmerAccount, language } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState(user?.role === 'employee' ? 'search' : 'farming'); // 'farming', 'profile', 'employee', 'search'

  // Profile Form States
  const [mobile, setMobile] = useState(user?.mobile || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [updating, setUpdating] = useState(false);

  // Translation dictionary
  const t = {
    brandHeader: language === 'bn' ? 'কৃষি ড্যাশবোর্ড' : 'Farmer Dashboard',
    welcome: language === 'bn' ? 'স্বাগতম' : 'Welcome',
    tabFarming: language === 'bn' ? 'খামার পরিস্থিতি' : 'Poultry Status',
    tabProfile: language === 'bn' ? 'প্রোফাইল আপডেট' : 'Update Profile',
    tabEmployee: language === 'bn' ? 'খামারী যোগ করুন' : 'Register Farmer',
    logoutBtn: language === 'bn' ? 'বাহির হন' : 'Log Out',
    roleEmployee: language === 'bn' ? '💼 কর্মচারী / Employee' : '💼 Employee',
    roleFarmer: language === 'bn' ? '🧑‍🌾 খামারী / Farmer' : '🧑‍🌾 Farmer',
    
    // Search tab translations
    tabSearch: language === 'bn' ? 'কৃষক অনুসন্ধান ও সহায়তা' : 'Farmer Support & Search',
    searchTitle: language === 'bn' ? 'কৃষক অনুসন্ধান' : 'Search Farmers',
    searchSubtitle: language === 'bn' ? 'কৃষকের মোবাইল নম্বর দিয়ে খুঁজুন' : 'Find farmer by mobile number',
    searchBtn: language === 'bn' ? 'খুঁজুন' : 'Search',
    fixBtn: language === 'bn' ? 'আপডেট করুন' : 'Update Account',
    farmerFound: language === 'bn' ? 'কৃষক পাওয়া গেছে' : 'Farmer Found',
    
    // Farming tab translations
    farmingTitle: language === 'bn' ? 'মুরগি খামার পরিস্থিতি ও তথ্য' : 'Poultry Farm Status & Logs',
    farmingSubtitle: language === 'bn' 
      ? 'মুরগি খামার পরিস্থিতি ও পূর্বাভাস খুব শীঘ্রই আসছে!' 
      : 'Chicken Farming Status & Predictions Coming Soon!',
    farmingDesc: language === 'bn'
      ? 'খামারে আজ কতটি ডিম হলো, মুরগি সুস্থ আছে কি না এবং মুরগির দামের ভবিষ্যৎ পূর্বাভাস জানার সুবিধাসমূহ খুব শীঘ্রই যুক্ত করা হচ্ছে।'
      : 'Track egg counts daily, monitor chicken health, and analyze poultry price forecasts. These features are launching soon.',
    farmingHelp: language === 'bn'
      ? 'খুব শীঘ্রই মুরগির চার্ট, খাবার ট্র্যাকার এবং খামার প্রবৃদ্ধি পরিমাপের সুবিধা যুক্ত করা হবে।'
      : 'Visual poultry charts, food tracking logs, and automated growth predictions are currently in development.',
    eggCard: language === 'bn' ? 'ডিম উৎপাদন' : 'Eggs Count',
    broilerCard: language === 'bn' ? 'মোট মুরগি' : 'Total Broilers',
    vaccineCard: language === 'bn' ? 'ওষুধের হিসাব' : 'Vaccine Logs',

    // Profile tab translations
    profileTitle: language === 'bn' ? 'প্রোফাইল আপডেট করুন' : 'Update Profile',
    profileSubtitle: language === 'bn' 
      ? 'আপনার প্রোফাইল তথ্য এবং পাসওয়ার্ড আপডেট করুন।' 
      : 'Manage your profile details and security credentials.',
    nameLabel: language === 'bn' ? 'নাম (পরিবর্তন অসম্ভব)' : 'Name (Read-only)',
    nameLockWarning: language === 'bn'
      ? '🔒 অফিশিয়াল ট্র্যাকিং এর জন্য আপনার নাম পরিবর্তন করা সম্ভব নয়।'
      : '🔒 Your name cannot be changed for official tracking purposes.',
    mobileLabel: language === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number',
    mobileHelp: language === 'bn' ? 'মোবাইল নম্বর পরিবর্তন করতে চাইলে নতুনটি লিখুন।' : 'Enter a new number if you wish to change your mobile.',
    passSection: language === 'bn' ? 'পাসওয়ার্ড পরিবর্তন' : 'Change Password',
    currPassLabel: language === 'bn' ? 'বর্তমান পাসওয়ার্ড' : 'Current Password',
    newPassLabel: language === 'bn' ? 'নতুন পাসওয়ার্ড' : 'New Password',
    newPassPlaceholder: language === 'bn' ? 'কমপক্ষে ৬টি অক্ষর' : 'At least 6 characters',
    confirmPassLabel: language === 'bn' ? 'নতুন পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm New Password',
    confirmPassPlaceholder: language === 'bn' ? 'আবার লিখুন' : 'Re-enter new password',
    saveBtn: language === 'bn' ? 'তথ্য সংরক্ষণ করুন' : 'Save Profile',

    // Errors
    errInvalidMobile: language === 'bn'
      ? 'মোবাইল নম্বরটি অবশ্যই ১১ ডিজিটের হতে হবে এবং ০১ দিয়ে শুরু হতে হবে।'
      : 'Mobile must be 11 digits and start with 01.',
    errEmptyCurrPass: language === 'bn'
      ? 'পাসওয়ার্ড পরিবর্তন করতে বর্তমান পাসওয়ার্ডটি দিন।'
      : 'Please enter your current password to set a new one.',
    errShortNewPass: language === 'bn'
      ? 'নতুন পাসওয়ার্ড কমপক্ষে ৬ ডিজিটের হতে হবে।'
      : 'New password must be at least 6 characters.',
    errPassMismatch: language === 'bn'
      ? 'নতুন পাসওয়ার্ড দুটি মেলেনি।'
      : 'New passwords do not match.',
    errNoChange: language === 'bn'
      ? 'পরিবর্তন করার জন্য নতুন তথ্য প্রদান করুন।'
      : 'Please change your mobile or input a new password.',
    errNameBlock: language === 'bn'
      ? 'আপনার নাম পরিবর্তন করা যাবে না।'
      : 'Your name cannot be changed.'
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    const updateData = {};

    // Check if mobile changed
    if (mobile !== user.mobile) {
      if (!/^01\d{9}$/.test(mobile)) {
        setProfileError(t.errInvalidMobile);
        return;
      }
      updateData.mobile = mobile;
    }

    // Check if password change requested
    if (newPassword) {
      if (!currentPassword) {
        setProfileError(t.errEmptyCurrPass);
        return;
      }
      if (newPassword.length < 6) {
        setProfileError(t.errShortNewPass);
        return;
      }
      if (newPassword !== confirmPassword) {
        setProfileError(t.errPassMismatch);
        return;
      }
      updateData.currentPassword = currentPassword;
      updateData.newPassword = newPassword;
    }

    if (Object.keys(updateData).length === 0) {
      setProfileError(t.errNoChange);
      return;
    }

    setUpdating(true);
    const result = await updateProfile(updateData);
    setUpdating(false);

    if (result.success) {
      setProfileSuccess(result.message);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setProfileError(result.message);
    }
  };

  // Farmer Search & Fix States
  const [searchMobile, setSearchMobile] = useState('');
  const [foundFarmer, setFoundFarmer] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchMsg, setSearchMsg] = useState({ type: '', text: '' });
  
  const [fixMobile, setFixMobile] = useState('');
  const [fixPassword, setFixPassword] = useState('');
  const [fixLoading, setFixLoading] = useState(false);

  const handleSearchFarmer = async (e) => {
    e.preventDefault();
    if (!searchMobile) return;
    setSearchLoading(true);
    setSearchMsg({ type: '', text: '' });
    setFoundFarmer(null);
    
    const result = await searchFarmer(searchMobile);
    setSearchLoading(false);
    
    if (result.success) {
      setFoundFarmer(result.farmer);
      setFixMobile(result.farmer.mobile);
      setFixPassword('');
    } else {
      setSearchMsg({ type: 'error', text: result.message });
    }
  };

  const handleFixFarmer = async (e) => {
    e.preventDefault();
    if (!foundFarmer) return;
    setFixLoading(true);
    setSearchMsg({ type: '', text: '' });
    
    const updateData = {};
    if (fixMobile && fixMobile !== foundFarmer.mobile) updateData.mobile = fixMobile;
    if (fixPassword) updateData.newPassword = fixPassword;
    
    if (Object.keys(updateData).length === 0) {
      setFixLoading(false);
      setSearchMsg({ type: 'error', text: t.errNoChange });
      return;
    }
    
    const result = await fixFarmerAccount(foundFarmer._id, updateData);
    setFixLoading(false);
    
    if (result.success) {
      setSearchMsg({ type: 'success', text: result.message });
      setFoundFarmer({ ...foundFarmer, mobile: fixMobile || foundFarmer.mobile });
      setFixPassword('');
    } else {
      setSearchMsg({ type: 'error', text: result.message });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/40 to-amber-50/40 bg-[length:200%_200%] animate-gradient-x flex flex-col font-sans w-full">
      
      {/* Top Banner Header */}
      <header className="glass-panel sticky top-0 z-30 w-full md:rounded-b-3xl">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-farm-green to-farm-darkGreen flex items-center justify-center text-2xl shadow-md select-none">
              🐔
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight">AgriMind</h1>
              <span className="text-[10px] text-slate-400 font-bold block -mt-1 tracking-wide uppercase">
                {t.brandHeader}
              </span>
            </div>
          </div>

          {/* User Profile Summary & Log out */}
          <div className="flex items-center gap-3">
            
            {/* User name & role badge */}
            <div className="hidden sm:flex flex-col items-end text-right">
              <span className="font-extrabold text-slate-800 text-sm flex items-center gap-1">
                {user?.name}
                <UserCheck className="w-4 h-4 text-farm-green" />
              </span>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border uppercase ${
                user?.role === 'employee' 
                  ? 'bg-amber-50 border-amber-200 text-farm-darkWarm' 
                  : 'bg-emerald-50 border-emerald-200 text-farm-darkGreen'
              }`}>
                {user?.role === 'employee' ? t.roleEmployee : t.roleFarmer}
              </span>
            </div>

            {/* Logout button */}
            <button
              onClick={logout}
              className="p-2.5 sm:px-4 sm:py-2 glass-panel hover:bg-rose-50 border-rose-100 text-rose-600 font-extrabold text-sm rounded-xl hover:scale-105 hover:shadow-md hover:shadow-rose-500/10 transition-all duration-300 flex items-center gap-1.5"
              title={t.logoutBtn}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{t.logoutBtn}</span>
            </button>

          </div>
        </div>
      </header>

      {/* Main Container - fully alignment controlled according to windows size */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Navigation Sidebar Tabs */}
        <div className="md:col-span-1 space-y-2">
          
          {/* Dashboard Summary card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-5 shadow-lg shadow-slate-900/20 mb-4 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-farm-neonTeal/20 rounded-full blur-2xl"></div>
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest block mb-1 relative z-10">
              {t.welcome}
            </span>
            <h3 className="font-black text-lg tracking-tight truncate">{user?.name}</h3>
            <p className="text-xs text-slate-400 font-medium truncate mt-1">📞 {user?.mobile}</p>
          </div>

          <nav className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-1">
            {/* Farming predictions placeholder (Hidden for employees) */}
            {user?.role !== 'employee' && (
              <button
                onClick={() => setActiveTab('farming')}
                className={`w-full p-4 rounded-2xl font-bold text-left flex items-center gap-3 transition-all duration-300 ${
                  activeTab === 'farming'
                    ? 'bg-gradient-to-r from-farm-neonTeal to-farm-deepBlue text-white shadow-lg shadow-farm-neonTeal/30 scale-[1.02]'
                    : 'glass-panel hover:bg-white/80 hover:scale-[1.01] text-slate-700'
                }`}
              >
                <Egg className="w-5 h-5 shrink-0" />
                <span className="text-sm font-extrabold">{t.tabFarming}</span>
              </button>
            )}

            {/* User profile tab */}
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full p-4 rounded-2xl font-bold text-left flex items-center gap-3 transition-all duration-300 ${
                activeTab === 'profile'
                  ? 'bg-gradient-to-r from-farm-green to-farm-darkGreen text-white shadow-lg shadow-emerald-500/30 scale-[1.02]'
                  : 'glass-panel hover:bg-white/80 hover:scale-[1.01] text-slate-700'
              }`}
            >
              <User className="w-5 h-5 shrink-0" />
              <span className="text-sm font-extrabold">{t.tabProfile}</span>
            </button>

            {/* Employee operations tabs */}
            {user?.role === 'employee' && (
              <>
                <button
                  onClick={() => setActiveTab('search')}
                  className={`w-full p-4 rounded-2xl font-bold text-left flex items-center gap-3 transition-all duration-300 col-span-2 md:col-span-1 ${
                    activeTab === 'search'
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-[1.02]'
                      : 'glass-panel hover:bg-white/80 hover:scale-[1.01] text-slate-700'
                  }`}
                >
                  <Search className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-extrabold">{t.tabSearch}</span>
                </button>
                <button
                  onClick={() => setActiveTab('employee')}
                  className={`w-full p-4 rounded-2xl font-bold text-left flex items-center gap-3 transition-all duration-300 col-span-2 md:col-span-1 ${
                    activeTab === 'employee'
                      ? 'bg-gradient-to-r from-farm-vividAmber to-farm-brightCoral text-white shadow-lg shadow-amber-500/30 scale-[1.02]'
                      : 'glass-panel hover:bg-white/80 hover:scale-[1.01] text-slate-700'
                  }`}
                >
                  <UserPlus className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-extrabold">{t.tabEmployee}</span>
                </button>
              </>
            )}
          </nav>
        </div>

        {/* Tab Contents Area */}
        <div className="md:col-span-3">
          
          {/* TAB 1: Farming predictions placeholder */}
          {activeTab === 'farming' && (
            <div className="glass-panel rounded-3xl p-6 sm:p-10 md:p-12 shadow-md flex flex-col items-center justify-center text-center space-y-6 min-h-[400px]">
              
              {/* Animated Giant Chicken Indicator */}
              <div className="relative">
                <div className="absolute inset-0 bg-amber-100 rounded-full blur-xl scale-125 animate-pulse-ring"></div>
                <div className="relative w-24 h-24 rounded-full bg-amber-50 flex items-center justify-center text-6xl shadow-md border-2 border-amber-100 animate-float select-none">
                  🐔
                </div>
              </div>

              <div className="max-w-md space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
                  {t.farmingTitle}
                </h3>
                <h4 className="text-farm-poultry font-bold text-sm uppercase tracking-wider">
                  {t.farmingSubtitle}
                </h4>
                <p className="text-slate-505 font-medium text-sm leading-relaxed pt-2">
                  {t.farmingDesc}
                </p>
                <p className="text-slate-400 text-xs italic font-semibold pt-1">
                  {t.farmingHelp}
                </p>
              </div>

              {/* Dummy Poultry Dashboard Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-4">
                <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 text-center opacity-60">
                  <span className="text-2xl block mb-1 select-none">🥚</span>
                  <span className="block text-xs font-bold text-slate-500">{t.eggCard}</span>
                  <span className="text-lg font-black text-slate-400">---</span>
                </div>
                <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 text-center opacity-60">
                  <span className="text-2xl block mb-1 select-none">🍗</span>
                  <span className="block text-xs font-bold text-slate-500">{t.broilerCard}</span>
                  <span className="text-lg font-black text-slate-400">---</span>
                </div>
                <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 text-center opacity-60">
                  <span className="text-2xl block mb-1 select-none">🩺</span>
                  <span className="block text-xs font-bold text-slate-500">{t.vaccineCard}</span>
                  <span className="text-lg font-black text-slate-400">---</span>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: User profile management section */}
          {activeTab === 'profile' && (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
              
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black text-slate-800">{t.profileTitle}</h3>
                <p className="text-xs font-bold text-slate-500">{t.profileSubtitle}</p>
              </div>

              {/* Feedback status */}
              {profileError && (
                <div className="flex items-start gap-2.5 p-3.5 text-sm text-red-750 bg-red-50 border-l-4 border-red-500 rounded-r-xl">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="font-bold whitespace-pre-line leading-relaxed">{profileError}</div>
                </div>
              )}

              {profileSuccess && (
                <div className="flex items-start gap-2.5 p-3.5 text-sm text-emerald-750 bg-emerald-50 border-l-4 border-farm-green rounded-r-xl animate-check">
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-farm-green" />
                  <div className="font-bold whitespace-pre-line leading-relaxed">{profileSuccess}</div>
                </div>
              )}

              <form onSubmit={handleProfileUpdate} className="space-y-6">
                
                {/* Name (Read-only/Disabled Input Field) */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-slate-400" />
                    {t.nameLabel}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={user?.name || ''}
                      disabled
                      className="w-full px-4 py-3 rounded-2xl border-2 border-slate-100 bg-slate-100 text-slate-400 font-bold cursor-not-allowed select-none"
                    />
                    <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
                      <Lock className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-amber-600 font-extrabold flex items-center gap-1">
                    {t.nameLockWarning}
                  </p>
                </div>

                {/* Mobile Number (Editable Input Field) */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-farm-green" />
                    {t.mobileLabel}
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-bold select-none text-base">
                      +৮৮
                    </span>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 11))}
                      placeholder="01712345678"
                      className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-farm-green focus:ring-0 focus:outline-none font-bold text-base transition-colors"
                      required
                      disabled={updating}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400 font-semibold">{t.mobileHelp}</p>
                </div>

                {/* Change Password Sub-Form */}
                <div className="border-t border-slate-100 pt-5 space-y-4">
                  <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-farm-warm" />
                    {t.passSection}
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Current Password */}
                    <div>
                      <label className="block text-xs font-bold text-slate-650 mb-1">
                        {t.currPassLabel}
                      </label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="••••••"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-farm-green focus:ring-0 focus:outline-none text-sm transition-colors"
                        disabled={updating}
                      />
                    </div>

                    {/* New Password */}
                    <div>
                      <label className="block text-xs font-bold text-slate-650 mb-1">
                        {t.newPassLabel}
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder={t.newPassPlaceholder}
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-farm-green focus:ring-0 focus:outline-none text-sm transition-colors"
                        disabled={updating}
                      />
                    </div>
                  </div>

                  {/* Confirm New Password */}
                  {newPassword && (
                    <div>
                      <label className="block text-xs font-bold text-slate-650 mb-1">
                        {t.confirmPassLabel}
                      </label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={t.confirmPassPlaceholder}
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-farm-green focus:ring-0 focus:outline-none text-sm transition-colors"
                        disabled={updating}
                        required={newPassword.length > 0}
                      />
                    </div>
                  )}
                </div>

                {/* Submit Profile Form Button */}
                <button
                  type="submit"
                  disabled={updating}
                  className="px-6 py-3 bg-farm-green hover:bg-farm-darkGreen text-white font-extrabold text-sm rounded-xl shadow-md shadow-emerald-700/5 hover:shadow-emerald-700/15 active:scale-98 transition-all flex items-center gap-1.5"
                >
                  {updating ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <span>{t.saveBtn}</span>
                  )}
                </button>

              </form>

            </div>
          )}

          {/* TAB 3: Employee registers farmer page */}
          {activeTab === 'employee' && user?.role === 'employee' && (
            <div className="glass-panel rounded-3xl p-1 shadow-md overflow-hidden w-full">
              <RegisterPage />
            </div>
          )}

          {/* TAB 4: Search and Fix Farmer Accounts */}
          {activeTab === 'search' && user?.role === 'employee' && (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black text-slate-800">{t.searchTitle}</h3>
                <p className="text-xs font-bold text-slate-500">{t.searchSubtitle}</p>
              </div>

              <form onSubmit={handleSearchFarmer} className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-bold select-none text-base">
                    +৮৮
                  </span>
                  <input
                    type="tel"
                    value={searchMobile}
                    onChange={(e) => setSearchMobile(e.target.value.replace(/\D/g, '').slice(0, 11))}
                    placeholder="01712345678"
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-0 focus:outline-none font-bold text-base transition-colors"
                    required
                    disabled={searchLoading}
                  />
                </div>
                <button
                  type="submit"
                  disabled={searchLoading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  {searchLoading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      <span className="hidden sm:inline">{t.searchBtn}</span>
                    </>
                  )}
                </button>
              </form>

              {searchMsg.text && (
                <div className={`flex items-start gap-2.5 p-3.5 text-sm font-bold rounded-xl border-l-4 ${
                  searchMsg.type === 'error' 
                    ? 'text-red-750 bg-red-50 border-red-500' 
                    : 'text-emerald-750 bg-emerald-50 border-farm-green'
                }`}>
                  {searchMsg.type === 'error' ? <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" /> : <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />}
                  <div className="whitespace-pre-line leading-relaxed">{searchMsg.text}</div>
                </div>
              )}

              {foundFarmer && (
                <div className="mt-6 p-5 border-2 border-indigo-100 rounded-2xl bg-indigo-50/50 backdrop-blur-sm">
                  <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                    <UserCheck className="w-5 h-5 text-indigo-500" />
                    {t.farmerFound}: {foundFarmer.name}
                  </h4>
                  <form onSubmit={handleFixFarmer} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-650 mb-1 flex items-center gap-1">
                        <Smartphone className="w-3 h-3 text-indigo-500" /> {t.mobileLabel}
                      </label>
                      <input
                        type="tel"
                        value={fixMobile}
                        onChange={(e) => setFixMobile(e.target.value.replace(/\D/g, '').slice(0, 11))}
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-0 focus:outline-none font-bold text-sm"
                        disabled={fixLoading}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-650 mb-1 flex items-center gap-1">
                        <Settings className="w-3 h-3 text-indigo-500" /> Override Password (Optional)
                      </label>
                      <input
                        type="text"
                        value={fixPassword}
                        onChange={(e) => setFixPassword(e.target.value)}
                        placeholder="Leave blank to keep current password"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-0 focus:outline-none text-sm"
                        disabled={fixLoading}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={fixLoading}
                      className="w-full sm:w-auto px-6 py-2.5 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-extrabold text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 mt-2"
                    >
                      {fixLoading ? 'Updating...' : t.fixBtn}
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

        </div>

      </main>
    </div>
  );
};

export default Dashboard;
