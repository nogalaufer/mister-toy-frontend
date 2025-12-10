import { httpService } from './http.service'
import { utilService } from './util.service'

const BASE_URL = 'toy/'

const LABELS = [
    'On wheels',
    'Box game',
    'Art',
    'Baby',
    'Doll',
    'Puzzle',
    'Outdoor',
    'Battery Powered',
]

export const toyService = {
    query,
    getById,
    save,
    remove,
    getEmptyToy,
    getRandomToy,
    getDefaultFilter,
    getToyLabels,
    getLabelCounts,
}

function query(filterBy = {}) {
    return httpService.get(BASE_URL, filterBy)
}

function getById(toyId) {
    return httpService.get(BASE_URL + toyId)
}

function remove(toyId) {
    return httpService.delete(BASE_URL + toyId)
}

function save(toy) {
    const method = toy._id ? 'put' : 'post'
    return httpService[method](BASE_URL + (toy._id || ''), toy)
}

function getLabelCounts() {
    return httpService.get(BASE_URL + 'label-counts')
}

function getEmptyToy() {
    return {
        name: '',
        price: '',
        inStock: true,
        labels: _getRandomLabels(),
    }
}

function getDefaultFilter() {
    return {
        txt: '',
        inStock: null,
        labels: [],
        sortBy: { type: '', sortDir: 1 },
    }
}

function getToyLabels() {
    return [...LABELS]
}

function getRandomToy() {
    const names = [
        'Remote Control Car',
        'Paint Set Deluxe',
        'Baby Einstein Piano',
        'Wooden Puzzle Set',
        '1000pc World Map Puzzle',
        '3D Jigsaw Puzzle',
        'Racing Skateboard',
        'Electronic Drum Kit',
        'Dancing Robot',
        'Musical Crib Mobile',
    ]

    const name = names[Math.floor(Math.random() * names.length)]

    return {
        _id: '',
        name,
        price: utilService.getRandomIntInclusive(20, 200),
        labels: _getRandomLabels(),
        imgUrl: '',
        inStock: Math.random() < 0.5,
    }
}

function _getRandomLabels() {
    const shuffledLabels = [...LABELS].sort(() => Math.random() - 0.5)
    const randomLabels = shuffledLabels.slice(0, 2)
    return randomLabels
}
