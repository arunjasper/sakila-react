import { useEffect, useState } from 'react';
import './pagination.css'

function Pagination({ total, currentPage, onPageChange }) {

    const [pages, setPages] = useState<number[]>([]);
    
    const handlePageClick = (e: number) => {
        onPageChange(e);
    }

    useEffect(() => {
        const pagesArray: number[] = [];
        let startPage = 1, endPage = 8
        if (currentPage > 7) {
            startPage = currentPage - 6
            endPage = (total === currentPage) ? currentPage : currentPage + 1
        }
        for (let i = startPage; i <= endPage; i++) {
            pagesArray.push(i);
        }
        setTimeout(() => {
            setPages(pagesArray);
        }, 0);
    }, [currentPage]);

    return (
        <div>
            <ul className="pagination">
                <li key='first'><a onClick={() => handlePageClick(1)}>&laquo;</a></li>
                {currentPage > 7 ? (<li><span className="dot">...</span></li>) : (<br />)}
                {pages.map((page) => {
                    return (<li key={page}><a className={page == currentPage ? 'active' : ''} onClick={() => handlePageClick(page)} >{page}</a></li>
                    )
                })
                }
                <li key='last'><a onClick={() => handlePageClick(total)}>&raquo;</a></li>
            </ul >
        </div >
    )
}

export default Pagination



