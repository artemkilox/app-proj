import React from 'react';
import styles from "./index.module.css";

const Pagination = ({slides, activeSlide, colorType}) => {

    const mainColors = ["rgba(36,40,43, 1)", "rgba(238,90,41, 1)"]
    const secondaryColors = ["rgb(194,194,194, 1)", "rgb(231,198,189, 1)"]

    // 0 1 2 3 4 5
    // 0 1 2
    //
    //
    // 3
    // 5

    return (
        <div className={styles.pagination}>
            <div
                className={styles.line}
                style={{background: "linear-gradient(180deg," + mainColors[colorType] + " 0%, " +
                        mainColors[colorType] + " " + (Math.ceil(((activeSlide)/(slides.length - 1)) * 100) - 1).toString() + "%, " +
                        secondaryColors[colorType] + " " + (Math.ceil(((activeSlide)/(slides.length - 1)) * 100) + 1).toString() + "%, " +
                        secondaryColors[colorType] + " 100%)"}}
            ></div>
            <div className={styles.dots}>
                {slides.map(slide =>
                    <div
                        key={slide.slideNum}
                        className={styles.dot}
                        style={(activeSlide + 1) > slide.slideNum ? {background: mainColors[colorType]}
                            : ((activeSlide + 1) === slide.slideNum) ? {background: mainColors[colorType]}
                                : {background: secondaryColors[colorType]}}
                    >
                        {(activeSlide + 1) > slide.slideNum &&
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M21 7.00009L9 19.0001L3.5 13.5001L4.91 12.0901L9 16.1701L19.59 5.59009L21 7.00009Z" fill="white"/>
                            </svg>
                        }
                        {(activeSlide + 1) === slide.slideNum &&
                            <div
                                className={styles.dotCenter}
                                style={{background: mainColors[colorType]}}
                            ></div>
                        }
                    </div>
                )}
            </div>
        </div>
    );
};

export default Pagination;