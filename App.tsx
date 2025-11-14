
import React, { useState, useCallback, useMemo } from 'react';
import { AppScreen, User, Mushroom } from './types';
import { MOCK_USER, MOCK_MUSHROOMS } from './constants';

import { SplashScreen } from './screens/SplashScreen';
import { AuthScreen } from './screens/AuthScreen';
import { OnboardingUsernameScreen } from './screens/OnboardingUsernameScreen';
import { OnboardingAvatarScreen } from './screens/OnboardingAvatarScreen';
import { HomeScreen } from './screens/HomeScreen';
import { BottomNavBar } from './components/BottomNavBar';
import { MycodexScreen, MycodexDetail } from './screens/MycodexScreen';
import { LeaderboardScreen } from './screens/LeaderboardScreen';
import { FriendsScreen } from './screens/FriendsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { MatchmakingScreen } from './screens/MatchmakingScreen';
import { GameVsScreen } from './screens/GameVsScreen';
import { GameScreen } from './screens/GameScreen';
import { GameSummaryScreen } from './screens/GameSummaryScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.SPLASH);
  const [user] = useState<User>(MOCK_USER);
  const [selectedMushroom, setSelectedMushroom] = useState<Mushroom | null>(null);
  const [gameResult, setGameResult] = useState<'VICTORY' | 'DEFEAT'>('VICTORY');

  const navigateTo = useCallback((newScreen: AppScreen) => {
    console.log(`Navigating to ${AppScreen[newScreen]}`);
    setScreen(newScreen);
  }, []);

  const handleSelectMushroom = (mushroom: Mushroom) => {
    setSelectedMushroom(mushroom);
    navigateTo(AppScreen.MYCODEX_DETAIL);
  };
  
  const handleEndGame = (result: 'correct' | 'incorrect' | 'timeout') => {
      setGameResult(result === 'correct' ? 'VICTORY' : 'DEFEAT');
      navigateTo(AppScreen.GAME_SUMMARY);
  };

  const renderScreen = () => {
    if (screen === AppScreen.MYCODEX_DETAIL && selectedMushroom) {
        return <MycodexDetail mushroom={selectedMushroom} onBack={() => navigateTo(AppScreen.MYCODEX)} />;
    }

    switch (screen) {
      case AppScreen.SPLASH:
        return <SplashScreen onAnimationEnd={() => navigateTo(AppScreen.AUTH)} />;
      case AppScreen.AUTH:
        return <AuthScreen onLogin={() => navigateTo(AppScreen.ONBOARDING_USERNAME)} />;
      case AppScreen.ONBOARDING_USERNAME:
        return <OnboardingUsernameScreen onUsernameSet={() => navigateTo(AppScreen.ONBOARDING_AVATAR)} />;
      case AppScreen.ONBOARDING_AVATAR:
        return <OnboardingAvatarScreen onAvatarSet={() => navigateTo(AppScreen.HOME)} />;
      case AppScreen.HOME:
        return <HomeScreen user={user} onFindDuel={() => navigateTo(AppScreen.MATCHMAKING)} />;
      case AppScreen.MYCODEX:
        return <MycodexScreen onSelectMushroom={handleSelectMushroom} onReviewMistakes={() => {}} />;
      case AppScreen.LEADERBOARD:
        return <LeaderboardScreen />;
      case AppScreen.FRIENDS:
        return <FriendsScreen />;
      case AppScreen.PROFILE:
        return <ProfileScreen user={user} />;
      case AppScreen.MATCHMAKING:
        return <MatchmakingScreen user={user} onMatchFound={() => navigateTo(AppScreen.GAME_VS)} />;
      case AppScreen.GAME_VS:
        return <GameVsScreen onGameStart={() => navigateTo(AppScreen.GAME_ROUND)} />;
      case AppScreen.GAME_ROUND:
        return <GameScreen onRoundEnd={handleEndGame} />;
      case AppScreen.GAME_SUMMARY:
        return <GameSummaryScreen result={gameResult} onRematch={() => navigateTo(AppScreen.MATCHMAKING)} onReturnHome={() => navigateTo(AppScreen.HOME)} />;
      default:
        return <HomeScreen user={user} onFindDuel={() => navigateTo(AppScreen.MATCHMAKING)} />;
    }
  };
  
  const showNavBar = useMemo(() => [
    AppScreen.HOME, 
    AppScreen.MYCODEX, 
    AppScreen.LEADERBOARD, 
    AppScreen.FRIENDS, 
    AppScreen.PROFILE
  ].includes(screen), [screen]);

  return (
    <div className="h-screen w-screen bg-black flex justify-center items-center">
        <div className="relative w-full max-w-lg h-full overflow-hidden bg-gray-900 shadow-2xl shadow-cyan-500/10">
            <div className="w-full h-full animate-fadeIn">
                {renderScreen()}
            </div>
            {showNavBar && <BottomNavBar activeScreen={screen} setScreen={navigateTo} />}
        </div>
    </div>
  );
};

export default App;
