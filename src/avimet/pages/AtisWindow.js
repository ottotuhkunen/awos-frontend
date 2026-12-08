// AtisWindow.jsx
import React from 'react';
import '../styles/MainPage.css';
import '../styles/SetupPage.css';

function formatMetrepToAtis(metrep, type, letter = 'A') {
    if (!metrep || metrep === 'NIL') return 'ATIS NIL';
    const normalizedType = String(type || '').toUpperCase();
    const atisType = normalizedType === 'ARRIVAL' || normalizedType === 'ARR' ? 'ARR' : 'DEP';

    let text = metrep
        .replace(/^MET REPORT EFHK\s+/i, `EFHK ${atisType} INFO ${letter}\n`)
        .replace(/^SPECIAL EFHK\s+/i, `EFHK ${atisType} INFO ${letter}\n`)
        .replace(/\b\d{2}(\d{4})Z\b/g, `$1\nATC IS CLSD\nAUTOMATIC REPORT\n`)
        .replace(/\bTOUCHDOWN ZONE\b/g, 'TDZ')
        .replace(/\bAND\b/g, 'AND')
        .replace(/\bVIS\b/g, `\nVIS`)
        .replace(/\b10KM\b/g, `10KM OR MORE`)
        .replace(/\bCLD\b/g, `\nCLD`)
        .replace(/\bFEW\b/g, 'FEW')
        .replace(/\bQNH\s+0*(\d+)HPA\b/g, 'QNH $1').replace(/\bQNH\s+0*(\d+)\b/g, 'QNH $1')
        .replace(/\bQFE\s*\d+HPA\b/g, '').replace(/\bQFE\b/g, '')
        .replace(/\bTREND?\b/g, ``)
        .replace(/\bNOSIG?\b/g, `NOSIG`)
        .replace(/\bDP(?:MS|\s*-?)0?(\d{1,2})\b/g, 'DP -$1')
        .replace(/\bDP(\d{2})\b/g, 'DP $1')
        .replace(/\bT0?(\d{1,2})\b/g, `\nT $1`)
        .replace(/(\d{3})\/(\d{1,2})KT/g, '$1 DEG $2 KT')
        .replace(/(\d{3})\//g, '$1 DEG')
        .replace(/=+/g, '')
        .replace(/ {2,}/g, '\n')
        .trim();

    return `${text}\nACK INFO ${letter}`;
}

const AtisWindow = ({ atisDep, atisArr, efhkData, type = 'DEPARTURE', onClose }) => {
    const normalizedType = String(type || '').toUpperCase();
    const isArrival = normalizedType === 'ARRIVAL' || normalizedType === 'ARR';
    const atisData = isArrival ? atisArr : atisDep;

    const explicitText =
        typeof atisData === 'string' ? atisData.trim() : atisData?.textAtis?.trim();

    const isNil = !explicitText || explicitText === 'ATIS NIL' || explicitText === 'NIL';
    const autoLetter = isArrival
        ? efhkData?.atisLetterArr || efhkData?.atis_letter_arr || 'A'
        : efhkData?.atisLetterDep || efhkData?.atis_letter_dep || 'A';

    const rawText = isNil
        ? formatMetrepToAtis(efhkData?.metrep, type, autoLetter)
        : explicitText;

    const atisText = rawText.replace(/\. /g, '.\n');

    return (
        <div className="main-content efhk-atis-window">
            <div
                className="setup-titlebar"
                style={{
                    borderTopLeftRadius: '8px',
                    borderTopRightRadius: '8px',
                    height: '24px',
                    fontSize: '1.2rem',
                }}
            >
                {type} ATIS
            </div>
            <div
                className="efhk-atis-content"
                style={{ whiteSpace: 'pre-line' }}
            >
                {atisText}
            </div>
        </div>
    );
};

export default AtisWindow;