import { toyService } from '../../services/toy.service'

export const SET_TOYS = 'SET_TOYS'
export const REMOVE_TOY = 'REMOVE_TOY'
export const ADD_TOY = 'ADD_TOY'
export const UPDATE_TOY = 'UPDATE_TOY'
export const TOY_UNDO = 'TOY_UNDO'

export const SET_MAX_PAGE = 'SET_MAX_PAGE'
export const SET_FILTER_BY = 'SET_FILTER_BY'
export const SET_IS_LOADING = 'SET_IS_LOADING'

const initialState = {
    toys: [],
    filterBy: toyService.getDefaultFilter(),
    lastToys: [],
    isLoading: false,
}

export function toyReducer(state = initialState, action = {}) {
    switch (action.type) {
        // Toys
        case SET_TOYS:
            return { ...state, toys: action.toys }

        case REMOVE_TOY:
            return {
                ...state,
                toys: state.toys.filter(toy => toy._id !== action.toyId),
                lastToys: [...state.toys],
            }

        case ADD_TOY:
            return { ...state, toys: [...state.toys, action.toy] }

        case UPDATE_TOY:
            return {
                ...state,
                toys: state.toys.map(toy =>
                    toy._id === action.toy._id ? action.toy : toy
                ),
            }

        case TOY_UNDO:
            return { ...state, toys: [...state.lastToys] }

        // Filter
        case SET_FILTER_BY:
            return {
                ...state,
                filterBy: { ...state.filterBy, ...action.filterBy },
            }

        // System
        case SET_IS_LOADING:
            return {
                ...state,
                isLoading: action.isLoading,
            }

        default:
            return state
    }
}
