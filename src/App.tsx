import './App.css'
import {useEffect, useRef, useState} from 'react'

export const App = () => {
    return (
        <>
            <CatsGallery></CatsGallery>
        </>
    )
}

const CatsGallery = () => {
    const galleryRef = useRef<HTMLDivElement | null>(null);
    const [grid, setGrid] = useState(0);

    useEffect(() => {
        const observer = new MutationObserver(() => {
            const newCount = galleryRef.current!.children.length;
            if (newCount === 1) {
                setGrid(1);
            } else if (newCount % 3 === 0) {
                setGrid(3);
            } else if (newCount % 2 === 0) {
                setGrid(2);
            }
        });
        if (galleryRef.current !== null) {
            observer.observe(galleryRef.current, {childList: true})
        }

        return (() => observer.disconnect());
    }, []);

    console.log(grid);
    return <div>
        <button onClick={window.addCat}>Добавить кота</button>
        <div style={{"gridTemplateColumns": `repeat(${grid}, 1fr)`}} ref={galleryRef} id="gallery"></div>
    </div>
}

declare global {
    interface Window {
        addCat: () => void;
    }
}
