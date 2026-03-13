import { createContext, useContext, useReducer } from 'react'
import { initialTasks, initialEvents, employees } from '@/data/data'

const AppContext = createContext(null)

const initialState = {
  tasks: initialTasks,
  events: initialEvents,
  employees: employees,
  likedEvents: [],
  showWidgets: true,
}

function appReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_TASK_STATUS': {
      const updatedTasks = state.tasks.map(task =>
        task.id === action.payload.id
          ? { ...task, status: action.payload.status }
          : task
      )
      return { ...state, tasks: updatedTasks }
    }

    case 'UPDATE_TASK_PRIORITY': {
      const updatedTasks = state.tasks.map(task =>
        task.id === action.payload.id
          ? { ...task, priority: action.payload.priority }
          : task
      )
      return { ...state, tasks: updatedTasks }
    }

    case 'UPDATE_TASK_EMPLOYEE': {
      const updatedTasks = state.tasks.map(task =>
        task.id === action.payload.id
          ? { ...task, employeeId: action.payload.employeeId }
          : task
      )
      return { ...state, tasks: updatedTasks }
    }

    case 'TOGGLE_EVENT_LIKE': {
      const isLiked = state.likedEvents.includes(action.payload)
      return {
        ...state,
        likedEvents: isLiked
          ? state.likedEvents.filter(id => id !== action.payload)
          : [...state.likedEvents, action.payload],
        events: state.events.map(event =>
          event.id === action.payload
            ? { ...event, likes: isLiked ? event.likes - 1 : event.likes + 1 }
            : event
        )
      }
    }

    case 'TOGGLE_WIDGETS':
      return { ...state, showWidgets: !state.showWidgets }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const getEmployeeById = (id) => state.employees.find(emp => emp.id === id)

  const getTaskStats = () => {
    const total = state.tasks.length
    const inProgress = state.tasks.filter(t => t.status === 'en_cours').length
    const toValidate = state.tasks.filter(t => t.status === 'a_valider').length
    const completed = state.tasks.filter(t => t.status === 'termine').length
    const toDo = state.tasks.filter(t => t.status === 'a_faire').length
    
    return { total, inProgress, toValidate, completed, toDo }
  }

  return (
    <AppContext.Provider value={{ 
      state, 
      dispatch, 
      getEmployeeById, 
      getTaskStats 
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
