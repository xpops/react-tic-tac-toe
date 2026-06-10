import Player from "./components/Player.jsx";

function App() {
  return (
    <main>
      <div id="game-container">
        <ol id="players">
          <Player initialName="Kim" symbol="X"></Player>
          <Player initialName="Yu" symbol="O"></Player>
        </ol>
        GAME BOARD
      </div>
    </main>
  );
}

export default App;
