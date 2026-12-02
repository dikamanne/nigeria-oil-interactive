
//maps a data value to svg pixel width

export function scaleLinear(value, maxVal, maxWidth){
    const clamped = Math.max(0, Math.min(value, maxVal));
    return (clamped /maxVal) * maxWidth;
}


//figures out x positions and widths for the stacked segment
export function computeStackedSegments(splits, totalWidth, startX=40) {
    let currentX = startX;
    return splits.map((item) => {
        const width = item.pct * totalWidth;
        const segment = {
            ...item,
            x: currentX,
            width
        };
        currentX += width;
        return segment;
    });
}

export function formatNairaBillions(amount) {
    return `₦${amount.toFixed(1)}B`;
}

