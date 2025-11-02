import React, {useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
  Alert,
} from 'react-native';

type Player = 'X' | 'O' | null;

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [gameOver, setGameOver] = useState<boolean>(false);

  const calculateWinner = (squares: Player[]): Player => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (gameOver || board[index]) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const winner = calculateWinner(newBoard);
    if (winner) {
      setGameOver(true);
      Alert.alert('Game Over!', `${winner} wins!`, [
        {
          text: 'Play Again',
          onPress: resetGame,
        },
      ]);
    } else if (newBoard.every(square => square !== null)) {
      setGameOver(true);
      Alert.alert('Game Over!', "It's a draw!", [
        {
          text: 'Play Again',
          onPress: resetGame,
        },
      ]);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setGameOver(false);
  };

  const renderSquare = (index: number) => {
    return (
      <TouchableOpacity
        style={[
          styles.square,
          board[index] && styles.squareFilled,
          isDarkMode ? styles.squareDark : styles.squareLight,
        ]}
        onPress={() => handleClick(index)}
        disabled={gameOver || board[index] !== null}>
        <Text
          style={[
            styles.squareText,
            board[index] === 'X' && styles.xText,
            board[index] === 'O' && styles.oText,
          ]}>
          {board[index]}
        </Text>
      </TouchableOpacity>
    );
  };

  const winner = calculateWinner(board);
  const status = winner
    ? `Winner: ${winner}`
    : board.every(square => square !== null)
    ? "It's a draw!"
    : `Next player: ${isXNext ? 'X' : 'O'}`;

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
    flex: 1,
  };

  const textColor = {
    color: isDarkMode ? '#ffffff' : '#000000',
  };

  return (
    <SafeAreaView style={[backgroundStyle, styles.container]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <View style={styles.content}>
        <Text style={[styles.title, textColor]}>Tic Tac Toe</Text>
        <Text style={[styles.status, textColor]}>{status}</Text>

        <View
          style={[
            styles.board,
            isDarkMode ? styles.boardDark : styles.boardLight,
          ]}>
          <View style={styles.row}>
            {renderSquare(0)}
            {renderSquare(1)}
            {renderSquare(2)}
          </View>
          <View style={styles.row}>
            {renderSquare(3)}
            {renderSquare(4)}
            {renderSquare(5)}
          </View>
          <View style={styles.row}>
            {renderSquare(6)}
            {renderSquare(7)}
            {renderSquare(8)}
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.resetButton,
            isDarkMode ? styles.resetButtonDark : styles.resetButtonLight,
          ]}
          onPress={resetGame}>
          <Text
            style={[
              styles.resetButtonText,
              isDarkMode ? styles.resetButtonTextDark : styles.resetButtonTextLight,
            ]}>
            Reset Game
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  status: {
    fontSize: 20,
    marginBottom: 30,
    fontWeight: '600',
    textAlign: 'center',
  },
  board: {
    borderRadius: 12,
    padding: 10,
    marginBottom: 30,
  },
  boardLight: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  boardDark: {
    backgroundColor: '#2a2a2a',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
  },
  square: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 2,
  },
  squareLight: {
    backgroundColor: '#ffffff',
    borderColor: '#e0e0e0',
  },
  squareDark: {
    backgroundColor: '#2a2a2a',
    borderColor: '#444',
  },
  squareFilled: {
    backgroundColor: '#f0f0f0',
  },
  squareText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  xText: {
    color: '#4CAF50',
  },
  oText: {
    color: '#f44336',
  },
  resetButton: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 150,
    alignItems: 'center',
  },
  resetButtonLight: {
    backgroundColor: '#2196F3',
  },
  resetButtonDark: {
    backgroundColor: '#1976D2',
  },
  resetButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },
  resetButtonTextLight: {
    color: '#ffffff',
  },
  resetButtonTextDark: {
    color: '#ffffff',
  },
});

export default App;
