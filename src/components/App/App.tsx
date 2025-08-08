import { useState, useEffect } from 'react'
import SearchBar from '../SearchBar/SearchBar'
import MovieGrid from '../MovieGrid/MovieGrid'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import MovieModal from '../MovieModal/MovieModal'
import toast, { Toaster } from 'react-hot-toast'
import { type Movie } from '../../types/movie'
import { fetchMovies } from '../../services/movieService'
import css from "./App.module.css"
import ReactPaginate from 'react-paginate'
import { keepPreviousData, useQuery } from '@tanstack/react-query'

export default function App() {
    const [currentMovie, setCurrentMovie] = useState<Movie | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [currentQuery, setCurrentQuery] = useState<string>("")
    const [page, setPage] = useState<number>(1)

    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    const selectMovie = (movie: Movie) => {
        setCurrentMovie(movie)
        openModal()
    }

    const { data: movies, isLoading, isError, isSuccess } = useQuery({
        queryKey: ["movie", currentQuery, page],
        queryFn: async () => fetchMovies(currentQuery, page),
        placeholderData: keepPreviousData,
        enabled: currentQuery != "",
        
    })

    const totalPages = movies?.total_pages ?? 1

    const searchSubmit = async (query: string) => {
        setCurrentQuery(query)
        setPage(1)
    };
        
        useEffect(() => {
            if (movies?.results.length == 0) {
                toast.error("No movies found for your request.")
            }
        }, [movies])
    
    return (
    <div className={css.app}>
            <Toaster />
            <SearchBar onSubmit={searchSubmit} />
            {isSuccess && totalPages > 1 && (
                <ReactPaginate
                pageCount={totalPages}
                pageRangeDisplayed={5}
                marginPagesDisplayed={1}
                onPageChange={({ selected }) => setPage(selected + 1)}
                forcePage={page - 1}
                containerClassName={css.pagination}
                activeClassName={css.active}
                nextLabel="→"
                previousLabel="←"
            />
            )}
            
            {isLoading && <Loader />}
            {isError && <ErrorMessage />}
            {movies && <MovieGrid onSelect={selectMovie} movies={movies.results} />}
            {isModalOpen && currentMovie && (
                <MovieModal onClose={closeModal} movie={currentMovie}/>
            )}
            
    </div>
)
};





