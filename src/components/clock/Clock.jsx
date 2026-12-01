"use client";

import { memo, useCallback, useEffect, useMemo, useState } from "react";

const Clock = ({styling}) => {
    
    const [date, setDate] = useState(new Date());
    useEffect(() => {
        const timerID = setInterval(() => tick(), 1000);
        return () => clearInterval(timerID);
    }, []);

    const tick = useCallback(() => {
        setDate(new Date());
    }, []);

    const options = { hour: "2-digit", minute: "2-digit", second: "2-digit" };
    const timeString = useMemo(() => date.toLocaleTimeString([], options), [date]);

    return <span style={styling}>{timeString}</span>;
};

export default memo(Clock);