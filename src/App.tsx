import UserList from './UserList';
import GradeCalculator from './GradeCalculator';
import StatusToggle from './StatusToggle'; 

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-12">
      <h1 className="text-3xl font-bold text-center text-gray-800 underline">
        Práctica de TypeScript - Mayra Rodríguez
      </h1>

      <section>
        <h2 className="text-center font-bold text-gray-400 uppercase mb-2">Ejercicio 1</h2>
        <UserList />
      </section>

      <section>
        <h2 className="text-center font-bold text-gray-400 uppercase mb-2">Ejercicio 2</h2>
        <GradeCalculator />
      </section>

      <section>
        <h2 className="text-center font-bold text-gray-400 uppercase mb-2">Ejercicio 3</h2>
        <StatusToggle />
      </section>
    </div>
  );
}

export default App;