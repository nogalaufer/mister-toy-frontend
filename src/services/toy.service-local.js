import { storageService } from './async-storage.service'
import { utilService } from './util.service'

const STORAGE_KEY = 'toyDB'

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

_createToys()

export const toyService = {
    query,
    getById,
    save,
    remove,
    getEmptyToy,
    getRandomToy,
    getDefaultFilter,
    getToyLabels,
}
window.ts = toyService

function query(filterBy = {}) {
    return storageService.query(STORAGE_KEY).then(toys => {
        // Create a shallow copy since sort() mutates the original array
        let filteredToys = [...toys]

        if (filterBy.txt) {
            const regExp = new RegExp(filterBy.txt, 'i')
            filteredToys = filteredToys.filter(toy => regExp.test(toy.name))
        }
        if (filterBy.inStock) {
            filteredToys = filteredToys.filter(
                toy => toy.inStock === JSON.parse(filterBy.inStock)
            )
        }
        if (filterBy.labels && filterBy.labels.length) {
            filteredToys = filteredToys.filter(
                toy =>
                    filterBy.labels.every(label => toy.labels.includes(label))
                // filterBy.labels.some(label => toy.labels.includes(label))
            )
        }

        const sortBy = filterBy.sortBy || { type: '', sortDir: 1 }
        const sortDirection = +sortBy.sortDir

        if (sortBy.type) {
            filteredToys.sort((toy1, toy2) => {
                if (sortBy.type === 'name') {
                    return toy1.name.localeCompare(toy2.name) * sortDirection
                } else if (sortBy.type === 'price' || sortBy.type === 'createdAt') {
                    return (toy1[sortBy.type] - toy2[sortBy.type]) * sortDirection
                }
            })
        } else {
            filteredToys.sort((toy1, toy2) => (toy2.createdAt - toy1.createdAt) * sortDirection)
        }

        return Promise.resolve(filteredToys)
    })
}

function getById(toyId) {
    return storageService.get(STORAGE_KEY, toyId)
}

function save(toy) {
    if (toy._id) {
        return storageService.put(STORAGE_KEY, toy)
    } else {
        toy.createdAt = Date.now()
        return storageService.post(STORAGE_KEY, toy)
    }
}

function remove(toyId) {
    return storageService.remove(STORAGE_KEY, toyId)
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

function _createToys() {
    const toys = utilService.loadFromStorage(STORAGE_KEY) || []
    if(!toys.length) {
        for (let i = 0; i < 8; i++) {
            toys.push(getRandomToy(utilService.makeId()))
        }
        utilService.saveToStorage(STORAGE_KEY, toys)
    }
}

function getRandomToy(_id = '') {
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
        _id,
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
