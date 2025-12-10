import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { Loader } from '../cmps/Loader'
import { ToyFilter } from '../cmps/ToyFilter'
import { ToyList } from '../cmps/ToyList'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service'
import { toyService } from '../services/toy.service'

import {
    loadToys,
    removeToy,
    removeToyOptimistic,
    saveToy,
    setFilter,
} from '../store/actions/toy.actions'

export function ToyIndex() {
    const toys = useSelector(storeState => storeState.toyModule.toys)
    const filterBy = useSelector(storeState => storeState.toyModule.filterBy)
    const isLoading = useSelector(storeState => storeState.toyModule.isLoading)

    useEffect(() => {
        loadToys().catch(err => {
            console.log('err:', err)
            showErrorMsg('Cannot load toys')
        })
    }, [filterBy])

    function onAddToy() {
        const toyToSave = toyService.getRandomToy()
        saveToy(toyToSave)
            .then(savedToy => {
                showSuccessMsg(`Toy added (id: ${savedToy._id})`)
            })
            .catch(err => {
                console.log('Cannot add toy', err)
                showErrorMsg('Cannot add toy')
            })
    }

    function onRemoveToy(toyId) {
        // removeToy(toyId)
        removeToyOptimistic(toyId) 
            .then(() => {
                showSuccessMsg('Toy removed successfully')
            })
            .catch(err => {
                console.log('Cannot remove toy', err)
                showErrorMsg('Cannot remove toy')
            })
    }

    function onSetFilter(filterBy) {
        setFilter(filterBy)
    }

    return (
        <section className="toy-index">
            <ToyFilter filterBy={filterBy} onSetFilter={onSetFilter} />
            <div className="add-toy" style={{ alignSelf: 'center' }}>
                <Link className="btn" to="/toy/edit">
                    Add Toy
                </Link>
                <button className='btn' onClick={onAddToy}>Add random toy 🔮</button>
            </div>
            {isLoading && <Loader />}
            {!isLoading && <ToyList toys={toys} onRemoveToy={onRemoveToy} />}
        </section>
    )
}
