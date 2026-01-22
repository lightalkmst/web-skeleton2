import { create } from 'zustand'
import './App.css'

const useStore = create ((set) => ({
  count: 1,
  inc: () => set ((state) => ({ count: state.count + 1 })),
}))

const Button = () => {
  const { count, inc } = useStore ()
  return (
    <div>
      <button onClick={inc}>{count} one up</button>
    </div>
  )
}

const App = () => {
  const { count, inc } = useStore ()
  return (
    <div>
      <Button />
      <Button />
    </div>
  )
}

export default App
