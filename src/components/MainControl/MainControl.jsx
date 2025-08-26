"use client"
import React, {useEffect} from 'react';
import styles from "./index.module.css";
import {$host} from "@/http";

const MainControl = ({object, state, setState, year, day}) => {

    const click = (num) => {
        setState(num)
        if(object.text[0] === "День"){
            $host.post('/', day === 0 ? "day" : "night").catch((e) => console.log(e.message))
        } else {
            $host.post('/', year === 0 ? "summer" : "winter").catch((e) => console.log(e.message))
        }
    }

    // useEffect(() => {
    //     $host.post('/', timeOfYear === 0 ? "summer" : "winter").catch((e) => console.log(e.message))
    // }, [timeOfYear])
    // useEffect(() => {
    //     $host.post('/', timeOfDay === 0 ? "day" : "night").catch((e) => console.log(e.message))
    // }, [timeOfDay])

    return (
        <div
            className={styles.cont}
            onClick={() => click(state === 0 ? 1 : 0)}
            style={(year === 0 && day === 0) ? {background: "#C7C3A9"} : {background: "#F7F6EF"}}
        >
            <div
                className={styles.svgCont}
                style={ state === 0 ? {marginLeft: "0"} : {marginLeft: "52px"}}
            >
                <svg className={styles.svg} width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d={object.svg[state].d} fill={object.svg[state].fill} />
                </svg>
            </div>
            <div
                className={styles.title}
                style={ state === 0 ? {marginLeft: "52px"} : {marginLeft: "4px"}}
            >
                {object.text[state]}
            </div>
        </div>
    );
};

export default MainControl;