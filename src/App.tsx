import { GameProvider, useGame } from './game/GameContext';
import { HomeScreen } from './screens/HomeScreen';
import { RulesScreen } from './screens/RulesScreen';
import { SetupScreen } from './screens/SetupScreen';
import { PassDeviceScreen } from './screens/PassDeviceScreen';
import { AnswerScreen } from './screens/AnswerScreen';
import { RevealScreen } from './screens/RevealScreen';
import { ScoreboardScreen } from './screens/ScoreboardScreen';
import { EndScreen } from './screens/EndScreen';

function Screens() {
  const { state } = useGame();

  switch (state.screen) {
    case 'home':
      return <HomeScreen />;
    case 'rules':
      return <RulesScreen />;
    case 'setup':
      return <SetupScreen />;
    case 'pass':
      return <PassDeviceScreen />;
    case 'answer':
      return <AnswerScreen />;
    case 'reveal':
      return <RevealScreen />;
    case 'scoreboard':
      return <ScoreboardScreen />;
    case 'end':
      return <EndScreen />;
    default:
      return <HomeScreen />;
  }
}

function App() {
  return (
    <GameProvider>
      <Screens />
    </GameProvider>
  );
}

export default App;
